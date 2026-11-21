#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
exec bundle exec jekyll serve --config _config.yml,_config.local.yml --host 127.0.0.1 --port 4003 --livereload --livereload-port 35733 --force_polling
