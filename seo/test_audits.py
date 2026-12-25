"""Offline unit tests for WorldGyan SEO audit suite."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from privacy_checks import protected_artifact, safe_lock_entry
from web.checks import HOST, PRIVATE, ROUTES, robot_policy, sitemap

ROOT = Path(__file__).resolve().parent


class AuditTests(unittest.TestCase):
    def test_robots_longest_match_and_named_agent(self):
        allow, sitemaps = robot_policy(
            "User-agent: *\nAllow: /\nDisallow: /private/\n"
            "User-agent: Baiduspider\nDisallow: /\n"
            f"Sitemap: {HOST}/sitemap.xml\n"
        )
        self.assertTrue(allow("Googlebot", "/"))
        self.assertFalse(allow("Googlebot", "/private/secret"))
        self.assertFalse(allow("BAIDUSPIDER", "/"))
        self.assertIn(f"{HOST}/sitemap.xml", sitemaps)

    def test_sitemap_rejects_duplicates(self):
        if not ROUTES:
            return
        rows = []
        url = HOST + ROUTES[0]
        sitemap(
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
            f'<url><loc>{url}</loc></url><url><loc>{url}</loc></url></urlset>',
            lambda *r: rows.append(r),
        )
        self.assertEqual(rows[0][1], "FAIL")

    def test_privacy_boundaries(self):
        self.assertTrue(protected_artifact("public/.env"))
        self.assertTrue(protected_artifact("public/app.js.map"))
        self.assertTrue(protected_artifact("public/dump.sql"))
        self.assertFalse(protected_artifact("public/logo.png"))
        self.assertTrue(safe_lock_entry({"resolved": "https://registry.npmjs.org/a/-/a-1.tgz", "integrity": "sha512-abc="}))
        self.assertFalse(safe_lock_entry({"resolved": "https://evil.example/a.tgz", "integrity": "sha512-abc="}))

    def test_offline_cli_report(self):
        with tempfile.TemporaryDirectory() as tmp:
            rpt = Path(tmp) / "offline.json"
            proc = subprocess.run([sys.executable, str(ROOT / "run.py"), "--report", str(rpt)],
                                  capture_output=True, text=True, check=True)
            data = json.loads(proc.stdout)
            self.assertEqual(data["mode"], "offline")
            self.assertTrue(rpt.with_suffix(".html").is_file())
            self.assertEqual(data["summary"].get("FAIL", 0), 0)
