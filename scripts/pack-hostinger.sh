#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="techpulse-hostinger.zip"
rm -f "$OUT"
zip -r "$OUT" . \
  -x "node_modules/*" \
  -x ".next/*" \
  -x "out/*" \
  -x ".git/*" \
  -x "*.zip"
echo "Created $OUT — upload this archive in hPanel → Node.js web app → Upload archive"
