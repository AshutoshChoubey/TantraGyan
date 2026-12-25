#!/usr/bin/env python3
"""World Gyan bounded deterministic SEO, AEO & GEO audit."""
import argparse
import datetime
import html
import json
import sys
import time
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener

from web.checks import (
    HOST, LLMS_PATH, NOINDEX_EXPECTED, PRIVATE, ROUTES,
    check_llms_txt, crawler_matrix, evaluate, robots, sitemap,
)

ROOT = Path(__file__).resolve().parent
CFG = json.loads((ROOT / "site.config.json").read_text())


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def fetch(url):
    opener = build_opener(ProxyHandler({}), NoRedirect())
    request = Request(url, headers={"User-Agent": "WorldGyanSEO/2.0"})
    try:
        with opener.open(request, timeout=10) as response:
            content = response.read(2_500_001)
            if len(content) > 2_500_000:
                raise ValueError("Response too large")
            return response.status, dict(response.headers), content.decode("utf-8", errors="replace")
    except HTTPError as exc:
        exc.close()
        return exc.code, {}, ""


def resolve_local_file(base_dir: Path, path: str) -> Path:
    clean = path.lstrip("/")
    if not clean:
        return base_dir / "index.html"
    direct = base_dir / clean
    if direct.is_file():
        return direct
    as_html = base_dir / (clean.rstrip("/") + ".html")
    if as_html.is_file():
        return as_html
    nested = base_dir / clean.rstrip("/") / "index.html"
    if nested.is_file():
        return nested
    return direct


def audit_web(mode, add, local_port=None, local_dir=None, discovery=False):
    paths = list(ROUTES) if mode in ("offline", "local", "local-dir") or discovery else list(ROUTES[:3])
    if mode in ("local", "local-dir"):
        for ni in NOINDEX_EXPECTED:
            if ni not in paths:
                paths.append(ni)
    edges = {}
    seen_titles = set()
    seen_descs = set()
    origin = f"http://127.0.0.1:{local_port}" if local_port else HOST
    targets = ["/robots.txt", "/sitemap.xml"]
    if LLMS_PATH:
        targets.append(LLMS_PATH)
    targets.extend(paths)

    for path in targets:
        headers = {}
        if mode == "offline":
            slug = html.escape(path)
            if path == "/robots.txt":
                body = "\n".join(["User-agent: *", "Allow: /", *["Disallow: " + p for p in PRIVATE],
                                  "Sitemap: " + HOST + "/sitemap.xml"])
            elif path == "/sitemap.xml":
                body = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(
                    f"<url><loc>{HOST}{p}</loc></url>" for p in ROUTES) + "</urlset>"
            elif LLMS_PATH and path == LLMS_PATH:
                body = f"# Fixture Site\n\n> Synthetic offline fixture verifying deterministic LLM discovery index parsing for WorldGyan SEO audits without network access.\n\n- [Home]({HOST}/)\n"
            else:
                links = "".join(f'<a href="{p}">Link</a>' for p in ROUTES)
                img = CFG.get("fixture_og_image", f"{HOST}/favicon.png")
                body = (
                    f'<html lang="en"><head><title>Fixture {slug}</title>'
                    f'<meta name="description" content="Synthetic description for {slug}.">'
                    f'<meta name="viewport" content="width=device-width,initial-scale=1">'
                    f'<meta property="og:title" content="Fixture {slug}">'
                    f'<meta property="og:description" content="Sample">'
                    f'<meta property="og:image" content="{img}">'
                    f'<meta property="og:image:alt" content="Fixture image">'
                    f'<meta name="twitter:card" content="summary_large_image">'
                    f'<meta name="twitter:image" content="{img}">'
                    f'<meta name="twitter:image:alt" content="Fixture image">'
                    f'<link rel="canonical" href="{HOST}{slug}"></head>'
                    f'<body><main><h1>Heading {slug}</h1>'
                    f'<p>Synthetic offline fixture text verifying WorldGyan deterministic SEO checks without touching any real website or network endpoint.</p>'
                    f'{links}</main></body></html>'
                )
            status = 200
        elif mode == "local-dir":
            fp = resolve_local_file(local_dir, path)
            if not fp.is_file():
                add(path + ":file", "FAIL", f"Missing built file: {fp.name}")
                continue
            body = fp.read_text(encoding="utf-8", errors="replace")
            status = 200
        else:
            try:
                status, headers, body = fetch(origin + path)
            except (OSError, ValueError):
                add(path + ":http", "BLOCKED", "Connection failed or response exceeded size budget")
                break
            if status == 429 or 500 <= status <= 599:
                add(path + ":http", "BLOCKED", f"HTTP {status}; halted without retry")
                break
            time.sleep(0.15)
        add(path + (":file" if mode == "local-dir" else ":http"),
            "PASS" if (status == 200 or (path in NOINDEX_EXPECTED and status == 404)) else "FAIL",
            f"{'Local file' if mode == 'local-dir' else f'HTTP {status}'}; redirects not followed")
        if status != 200:
            if path == "/robots.txt" and mode == "live":
                add("robots-gate", "BLOCKED", "Robots unavailable; page sample not requested")
                break
            continue
        if path == "/robots.txt":
            eligible = robots(body, add)
            if discovery or mode in ("local", "local-dir"):
                crawler_matrix(body, add)
            if mode == "live" and not eligible:
                add("robots-gate", "BLOCKED", "Robots restricted; page sample not requested")
                break
        elif path == "/sitemap.xml":
            sitemap(body, add)
        elif LLMS_PATH and path == LLMS_PATH:
            check_llms_txt(body, add)
        else:
            is_ni = path in NOINDEX_EXPECTED
            edges[path] = evaluate(path, body, headers, seen_titles, seen_descs, add, expect_noindex=is_ni)

    if discovery or mode in ("local", "local-dir"):
        start = ROUTES[0] if ROUTES and ROUTES[0] in edges else None
        confirmed = {start} if start else set()
        while True:
            reached = confirmed | {p for src in confirmed for p in edges.get(src, set()) if p in edges and p in ROUTES}
            if reached == confirmed:
                break
            confirmed = reached
        if len(ROUTES) > 1:
            add("canonical-navigation-coverage", "PASS" if len(confirmed) == len(ROUTES) else "FAIL",
                f"{len(confirmed)}/{len(ROUTES)} canonical public pages reachable from {start} via HTML links")
        add("verified-index-status", "NOT RUN", "Requires Search Console/Bing evidence; crawl eligibility is not indexing")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode_grp = parser.add_mutually_exclusive_group()
    mode_grp.add_argument("--live", action="store_true")
    mode_grp.add_argument("--local-port", type=int)
    mode_grp.add_argument("--local-dir", type=Path)
    parser.add_argument("--discovery", action="store_true")
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    if args.local_port is not None and not 1 <= args.local_port <= 65535:
        parser.error("Port must be in range 1-65535")
    mode = "live" if args.live else "local" if args.local_port else "local-dir" if args.local_dir else "offline"
    rows = []

    def add(check, status, evidence):
        rows.append({"check": check, "status": status, "evidence": evidence})

    audit_web(mode, add, args.local_port, args.local_dir.resolve() if args.local_dir else None, args.discovery)
    if args.live and not args.discovery:
        add("full-public-route-audit", "NOT RUN", "Live mode without --discovery is a 3-page smoke audit")
    add("lighthouse-and-field-data", "NOT RUN", "Run seo/web/lab.sh for lab metrics; no field CrUX data checked")

    counts = {}
    for r in rows:
        counts[r["status"]] = counts.get(r["status"], 0) + 1
    report = {
        "schema": 2,
        "site": HOST,
        "mode": mode,
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "summary": counts,
        "checks": rows,
    }
    output = json.dumps(report, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(output)
        if args.report.suffix == ".json":
            labels = ("check", "status", "evidence")
            cells = "".join("<tr>" + "".join("<td>" + html.escape(str(row[key])) + "</td>" for key in labels) + "</tr>" for row in rows)
            args.report.with_suffix(".html").write_text(
                '<!doctype html><html lang="en"><meta charset="utf-8">'
                f'<title>SEO Report - {html.escape(HOST)}</title><h1>SEO Report: {html.escape(HOST)}</h1>'
                f'<p>{html.escape(mode)} / {html.escape(report["timestamp"])} / {html.escape(json.dumps(counts))}</p>'
                '<table><thead><tr><th>Check</th><th>Status</th><th>Evidence</th></tr></thead>'
                f'<tbody>{cells}</tbody></table></html>'
            )
    sys.stdout.write(output)
    return int(any(row["status"] in {"FAIL", "BLOCKED"} for row in rows))


if __name__ == "__main__":
    sys.exit(main())
