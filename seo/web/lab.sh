#!/bin/sh
# Run Unlighthouse against a local loopback server only (never production).
set -eu
cd "$(dirname "$0")"
web="$(pwd -P)"
root="$(cd .. && pwd -P)"
port="$1"
device="$2"
case "$port" in *[!0-9]*|'') echo "Usage: sh seo/web/lab.sh PORT mobile|desktop" >&2; exit 2;; esac
[ "$port" -ge 1 ] && [ "$port" -le 65535 ] || exit 2
case "$device" in mobile|desktop) ;; *) echo "Device must be mobile or desktop" >&2; exit 2;; esac
entry="${UNLIGHTHOUSE_BIN:-$web/node_modules/.bin/unlighthouse-ci}"
[ -x "$entry" ] || { echo "Install locked CLI first (sh seo/web/install.sh) or set UNLIGHTHOUSE_BIN" >&2; exit 2; }
urls="$(python3 -c 'import json; print(",".join(json.load(open("routes.json"))))')"
mkdir -p "$root/reports"
out="$(mktemp -d "$root/reports/browser-$device-XXXXXXXX")"
exec "$entry" "--$device" --site "http://127.0.0.1:$port" --urls "$urls"   --config-file "$web/unlighthouse.config.mjs"   --output-path "$out/out" --reporter jsonExpanded
