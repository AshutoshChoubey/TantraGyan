"""Read-only hygiene check for tracked public artifacts, vendor files and npm lockfile."""
import json
import re
import subprocess
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
CFG = json.loads((Path(__file__).resolve().parent / "site.config.json").read_text())
RESTRICTED_SUFFIXES = {".map", ".pem", ".key", ".p12", ".pfx", ".jks", ".env", ".db", ".sqlite", ".sqlite3", ".sql", ".log"}
RESTRICTED_NAMES = {".git", ".env", "credentials", "service-account"}


def protected_artifact(path):
    parts = tuple(p.lower() for p in PurePosixPath(path).parts)
    return any(p in RESTRICTED_NAMES or p.startswith((".env.", "service-account", "credentials")) for p in parts) or PurePosixPath(path.lower()).suffix in RESTRICTED_SUFFIXES


def safe_lock_entry(entry):
    if entry.get("inBundle") is True and not entry.get("resolved") and not entry.get("link"):
        return True
    try:
        url = urlsplit(entry.get("resolved", ""))
    except (ValueError, TypeError):
        return False
    return (
        url.scheme == "https" and url.netloc == "registry.npmjs.org"
        and not (url.query or url.fragment or entry.get("link"))
        and bool(re.fullmatch(r"sha512-[A-Za-z0-9+/]+={0,2}", entry.get("integrity", "")))
    )


def audit():
    public_dirs = CFG.get("public_dirs", [])
    risky = 0
    reviewed = 0
    for pd in public_dirs:
        raw = subprocess.run(["git", "ls-files", "--stage", "-z", "--", pd], cwd=ROOT, capture_output=True, check=True).stdout
        for entry in raw.split(b"\0"):
            if not entry:
                continue
            meta, path = entry.decode().split("\t", 1)
            reviewed += 1
            if meta.split()[0] == "120000" or protected_artifact(path):
                risky += 1
    seo_bad = 0
    raw_seo = subprocess.run(["git", "ls-files", "--stage", "-z", "--", "seo"], cwd=ROOT, capture_output=True, check=True).stdout
    for entry in raw_seo.split(b"\0"):
        if not entry:
            continue
        meta, path = entry.decode().split("\t", 1)
        if ".git/" in path or path.startswith(("seo/.work/", "seo/reports/", "seo/web/node_modules/")) or protected_artifact(path):
            seo_bad += 1
    lock_path = ROOT / "seo/web/package-lock.json"
    unpinned = 0
    lock_count = 0
    if lock_path.is_file():
        pkgs = json.loads(lock_path.read_text())["packages"]
        lock_count = len(pkgs) - 1
        unpinned = sum(not safe_lock_entry(e) for k, e in pkgs.items() if k)
    results = {
        "tracked_public_artifacts_reviewed": reviewed,
        "risky_public_artifacts": risky,
        "disallowed_seo_tracked_files": seo_bad,
        "locked_cli_dependency_entries_checked": lock_count,
        "unapproved_locked_dependency_locators": unpinned,
    }
    print(json.dumps(results, indent=2))
    return int(bool(risky or seo_bad or unpinned))


if __name__ == "__main__":
    raise SystemExit(audit())
