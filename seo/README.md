# SEO, AEO & GEO Audit Toolkit — TantraGyan

Independent, production-isolated audit tooling adapted from WorldGyan's Kundli Studio reference (`vedic-astrology-kundali-studio/seo/`).

- Canonical host: `https://t.worldgyan.com`
- AI training policy: Existing robots.txt explicitly welcomes search and AI crawlers (OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, etc.). Preserved unchanged; added Disallow: /seo/ to keep audit tooling out of search crawls.
- No paid APIs, external submissions, or production bundle imports.

## Reproducible Commands (from repo root)

```bash
# 1. Offline fixture self-test & unit tests
python3 -m unittest discover -s seo -p 'test_*.py' -v
python3 seo/run.py --report seo/reports/offline.json

# 2. Local built directory audit (deterministic HTML, robots, sitemap, llms.txt, AI crawler matrix)
python3 seo/run.py --local-dir <BUILT_DIR> --report seo/reports/local-dir.json

# 3. Local loopback HTTP audit (optional)
python3 seo/run.py --local-port <PORT> --report seo/reports/local-http.json

# 4. Bounded logged-out live audit (only after deployment)
python3 seo/run.py --live --discovery --report seo/reports/live-discovery.json

# 5. Unlighthouse / Lighthouse lab audit (mobile & desktop against local server)
sh seo/web/install.sh   # or pass UNLIGHTHOUSE_BIN=/path/to/unlighthouse-ci
sh seo/web/lab.sh <PORT> mobile
sh seo/web/lab.sh <PORT> desktop

# 6. Privacy & lockfile hygiene check
python3 seo/privacy_checks.py
```

## Vendored Claude SEO Scripts (MIT, offline, zero API keys)

```bash
# Requires beautifulsoup4/lxml/requests from seo/vendor/claude-seo/requirements.txt (metadata_template.py & schema_generate.py are pure stdlib)
python3 seo/vendor/claude-seo/scripts/page_checks.py --file <PAGE.html> --base-url https://t.worldgyan.com/
python3 seo/vendor/claude-seo/scripts/metadata_template.py --pairs-file <PAIRS.json> --json
python3 seo/vendor/claude-seo/scripts/content_quality.py <PAGE.html> --json
```
