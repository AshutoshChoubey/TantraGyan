"""Deterministic checks for safe public HTML, robots, sitemap, llms.txt and AI crawlers."""
import json
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

CFG = json.loads((Path(__file__).resolve().parents[1] / "site.config.json").read_text())
HOST = CFG["canonical_host"].rstrip("/")
HOST_NETLOC = urlsplit(HOST).netloc
ROUTES = tuple(json.loads(Path(__file__).with_name("routes.json").read_text()))
PRIVATE = tuple(CFG.get("private_paths", ()))
NOINDEX_EXPECTED = tuple(CFG.get("noindex_routes", ()))
PUBLIC_IMAGE_PREFIXES = tuple(CFG.get("public_image_prefixes", ("/",)))
ALLOWED_IMAGE_HOSTS = tuple(CFG.get("allowed_image_hosts", (HOST_NETLOC,)))
LLMS_PATH = CFG.get("llms_txt_path")
SITEMAP_EXTRA = tuple(CFG.get("sitemap_extra_urls", ()))


class Page(HTMLParser):
    def __init__(self, body):
        super().__init__()
        self.tags = {}
        self.title = ""
        self.words = []
        self.headings = []
        self.context = None
        self.current_heading = None
        self.heading_text = []
        self.ld = []
        self.feed(body)

    def handle_starttag(self, tag, attrs):
        attrs_d = {k.lower(): (v if v is not None else "") for k, v in attrs}
        self.tags.setdefault(tag.lower(), []).append(attrs_d)
        t = tag.lower()
        if t in ("title", "script", "style", "noscript"):
            self.context = t
        if t == "script" and "application/ld+json" in attrs_d.get("type", "").lower():
            self.context = "jsonld"
        if t in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.current_heading = int(t[1])
            self.heading_text = []

    def handle_endtag(self, tag):
        t = tag.lower()
        if t in ("title", "script", "style", "noscript"):
            self.context = None
        if t in ("h1", "h2", "h3", "h4", "h5", "h6") and self.current_heading == int(t[1]):
            self.headings.append((self.current_heading, " ".join("".join(self.heading_text).split())))
            self.current_heading = None
            self.heading_text = []

    def handle_data(self, data):
        if self.current_heading is not None:
            self.heading_text.append(data)
        if self.context == "title":
            self.title += data
        elif self.context == "jsonld":
            self.ld.append(data)
        elif self.context is None:
            self.words.extend(data.split())


def canonical_candidates(path):
    return {HOST + path}


def evaluate(path, body, headers, observed_titles, observed_descs, add, expect_noindex=False):
    page = Page(body)
    tags = page.tags
    metadata = {}
    social = {}
    for v in tags.get("meta", ()):
        if "name" in v:
            metadata[v["name"].lower()] = v.get("content", "")
        if "property" in v:
            social[v["property"].lower()] = v.get("content", "")
    canon = [v.get("href", "") for v in tags.get("link", ()) if "canonical" in v.get("rel", "").lower().split()]
    robots_str = str(metadata.get("robots", "")) + " " + str(headers.get("X-Robots-Tag", ""))
    has_noindex = bool(re.search(r"\b(noindex|none)\b", robots_str, re.I))

    def check(key, ok, detail):
        add(path + ":" + key, "PASS" if ok else "FAIL", detail)

    if expect_noindex:
        check("noindex-expected", has_noindex, "Private/redirect/error page carries noindex directive")
        return set()

    check("canonical", canon == [HOST + path], f"Single self-canonical (found {canon[:2]})")
    check("indexable", not has_noindex, "No unintended noindex")
    title = " ".join(page.title.split())
    desc = " ".join(metadata.get("description", "").split())
    check("title", bool(title), f"Non-empty title ({len(title)} chars)")
    check("description", bool(desc), f"Search description ({len(desc)} chars)")
    check("viewport", bool(metadata.get("viewport")), "Mobile viewport")
    check("lang", any(v.get("lang", "").strip() for v in tags.get("html", ())), "Document language")
    h1_count = len(tags.get("h1", ()))
    check("heading", h1_count == 1, f"Single H1 heading (found {h1_count})")
    skips = 0
    for (lvl_a, _), (lvl_b, _) in zip(page.headings, page.headings[1:]):
        if lvl_b > lvl_a + 1:
            skips += 1
    check("heading-hierarchy", skips == 0, f"No skipped heading levels (skips={skips})")
    check("alt", all("alt" in image for image in tags.get("img", ())), "All img tags include alt attributes")
    check("thin-content", len(page.words) >= 20, f"At least 20 visible words (found {len(page.words)})")
    check("unique-title", title not in observed_titles, "Distinct title across audited pages")
    observed_titles.add(title)
    check("unique-description", bool(desc) and desc not in observed_descs, "Distinct non-empty meta description")
    if desc:
        observed_descs.add(desc)
    check("social", bool(social.get("og:title") and social.get("og:description")), "Open Graph title and description")
    image = social.get("og:image") or ""
    try:
        share = urlsplit(image)
        valid_share = (
            share.scheme == "https"
            and share.netloc in ALLOWED_IMAGE_HOSTS
            and any(share.path.startswith(p) for p in PUBLIC_IMAGE_PREFIXES)
            and not share.fragment
        )
    except ValueError:
        valid_share = False
    check("social-image", valid_share and bool(social.get("og:image:alt")),
          "Public HTTPS og:image with og:image:alt")
    tw_img = metadata.get("twitter:image") or ""
    check("social-card",
          metadata.get("twitter:card") == "summary_large_image"
          and bool(metadata.get("twitter:image:alt"))
          and bool(tw_img) and tw_img == image,
          "Large X/Twitter card matches og:image with twitter:image:alt")
    try:
        valid_ld = all(isinstance(json.loads(value), (dict, list)) for value in page.ld)
    except ValueError:
        valid_ld = False
    check("structured-data", valid_ld, f"JSON-LD parses cleanly ({len(page.ld)} blocks); facts require review")
    internal = set()
    for link in tags.get("a", ()):
        href = link.get("href") or ""
        try:
            target = urlsplit(urljoin(HOST + path, href))
        except ValueError:
            continue
        if href and target.scheme == "https" and target.netloc == HOST_NETLOC and target.path in ROUTES:
            internal.add(target.path)
    if len(ROUTES) > 1:
        check("crawlable-navigation", bool(internal - {path}), "Links to another canonical public page")
    return internal


def sitemap(body, add):
    try:
        root = ET.fromstring(body)
        ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
        locs = [x.text.strip() for x in root.findall(f"{ns}url/{ns}loc") if x.text]
        expected = sorted(set([HOST + x for x in ROUTES] + list(SITEMAP_EXTRA)))
        no_dups = len(locs) == len(set(locs))
        no_private = all(
            not any(urlsplit(u).path.startswith(p) for p in PRIVATE)
            and urlsplit(u).path not in NOINDEX_EXPECTED
            for u in locs
        )
        ok = root.tag == ns + "urlset" and no_dups and no_private and sorted(set(locs)) == expected
        detail = f"{len(locs)} URLs (unique={len(set(locs))}, expected={len(expected)}, private_leak={not no_private})"
    except (ET.ParseError, TypeError, ValueError):
        ok = False
        detail = "Invalid XML sitemap"
    add("sitemap", "PASS" if ok else "FAIL", detail)


def check_llms_txt(body, add):
    lines = [ln.strip() for ln in body.splitlines() if ln.strip()]
    has_h1 = bool(lines and lines[0].startswith("# "))
    has_links = "https://" in body
    ok = has_h1 and has_links and len(body) >= 120
    add("llms-txt", "PASS" if ok else "FAIL", f"H1={has_h1}, links={has_links}, bytes={len(body)}")


def robot_policy(body):
    groups = []
    agents = []
    rules = []
    has_rules = False
    sitemaps = set()
    for line in body.splitlines():
        key, _, value = line.split("#", 1)[0].partition(":")
        key, value = key.strip().lower(), value.strip()
        if key == "user-agent" and value:
            if has_rules:
                groups.append((agents, rules))
                agents, rules, has_rules = [], [], False
            agents.append(value.lower())
        elif key in ("allow", "disallow") and agents:
            has_rules = True
            if value.startswith("/"):
                rules.append((key == "allow", value))
        elif key == "sitemap" and value:
            sitemaps.add(value)
    if agents:
        groups.append((agents, rules))

    def allowed(agent, path):
        agent = agent.lower()
        exact = any(agent in names for names, _ in groups)
        candidates = []
        for names, group in groups:
            if (agent if exact else "*") not in names:
                continue
            for allow, rule in group:
                terminal = rule.endswith("$")
                pattern = rule[:-1] if terminal else rule
                regex = "^" + ".*".join(re.escape(part) for part in pattern.split("*"))
                if terminal:
                    regex += "$"
                if re.match(regex, path):
                    candidates.append((len(pattern.encode("utf-8")), allow))
        return max(candidates, default=(0, True))[1]

    return allowed, sitemaps


def robots(body, add):
    allowed, sitemaps = robot_policy(body)
    eligible = all(allowed("Googlebot", path) for path in ROUTES)
    excluded = all(not allowed("Googlebot", path) for path in PRIVATE)
    mapped = HOST + "/sitemap.xml" in sitemaps
    add("robots", "PASS" if eligible and excluded and mapped else "FAIL",
        f"Public allowed={eligible}; private excluded={excluded}; sitemap declared={mapped}")
    return eligible


SEARCH_AGENTS = (
    "Googlebot", "bingbot", "DuckDuckBot", "Applebot", "YandexBot",
    "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "Baiduspider", "PetalBot",
)
TRAINING_CONTROLS = ("GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot")


def crawler_matrix(body, add):
    allowed, _ = robot_policy(body)
    for agent in SEARCH_AGENTS:
        public = sum(allowed(agent, route) for route in ROUTES)
        private = sum(allowed(agent, route) for route in PRIVATE)
        add("discovery:" + agent, "PASS" if public == len(ROUTES) and not private else "BLOCKED",
            f"Robots policy: public {public}/{len(ROUTES)} allowed; private {private}/{len(PRIVATE)} allowed. "
            "Policy eligibility only, not verified indexing.")
    for agent in TRAINING_CONTROLS:
        public = sum(allowed(agent, route) for route in ROUTES)
        add("training-policy:" + agent, "N/A",
            f"Observed public access {public}/{len(ROUTES)}; training control kept separate from search policy.")
