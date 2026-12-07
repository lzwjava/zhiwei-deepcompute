#!/usr/bin/env bash
# Deploy the static site to the Ubuntu VPS (nginx, port 80).
# Usage: ./deploy-remote.sh [user@host]   (default: root@8.148.247.56)
set -euo pipefail

TARGET="${1:-root@8.148.247.56}"
ROOT=/var/www/zhiwei

rsync -az --delete \
  --exclude .git --exclude .github --exclude .wrangler \
  --exclude .DS_Store --exclude README.md --exclude wrangler.jsonc \
  --exclude deploy-remote.sh \
  ./ "$TARGET:$ROOT/"

ssh "$TARGET" "chown -R www-data:www-data $ROOT && nginx -t && systemctl reload nginx"
echo "Deployed to http://${TARGET#*@}/"
