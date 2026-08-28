#!/usr/bin/env bash
set -euo pipefail
if ! pg_isready -q 2>/dev/null; then
  sudo pg_ctlcluster 16 main start
fi
PGPASSWORD=techpulse psql -h 127.0.0.1 -U techpulse -d techpulse -c 'SELECT 1' >/dev/null
echo "PostgreSQL is ready (database: techpulse)"
