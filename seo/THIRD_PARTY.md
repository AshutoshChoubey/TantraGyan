# Third-Party Source Inventory

| Tool | Upstream | Pinned Version / Commit | License | Integration |
| --- | --- | --- | --- | --- |
| Unlighthouse | https://github.com/harlan-zw/unlighthouse | `@unlighthouse/cli@0.20.0` (tag commit `61be05cf66de49ab55217609bafb1c15340cfc83`) | MIT | Locked npm package (`seo/web/package-lock.json`), local Chrome loopback only, excluded from production bundle. No duplicate 625 MB source snapshot copied. |
| Claude SEO (selected scripts) | https://github.com/AgriciDaniel/claude-seo | `v3.0.1` (`63e1a5905c709e2149f0143d6c29b67892baa140`) | MIT | Minimal offline Python scripts in `seo/vendor/claude-seo/scripts/` with upstream `LICENSE`. No paid API keys, no DataForSEO/Google Ads, no Claude runtime, no nested `.git`. |
| AsoBeast | https://github.com/AsoBeast/asobeast | Not installed | AGPL-3.0-only | Excluded: this repository has no mobile app or Google Play / App Store listing. |

No paid subscriptions, API keys, external telemetry, or production data-sharing services are required.
