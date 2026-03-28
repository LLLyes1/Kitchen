#!/usr/bin/env bash
set -euo pipefail

# 用法:
#   bash /opt/Kitchen/ops/deploy-from-zip.sh /root/Kitchen-latest.zip
#   bash /opt/Kitchen/ops/deploy-from-zip.sh /root/Kitchen-latest.zip /opt/Kitchen kitchen-web

ZIP_PATH="${1:-/root/Kitchen-latest.zip}"
TARGET_DIR="${2:-/opt/Kitchen}"
PM2_APP_NAME="${3:-kitchen-web}"
PORT="${PORT:-5180}"
HOST="${HOST:-0.0.0.0}"

if [[ ! -f "$ZIP_PATH" ]]; then
  echo "[ERROR] 找不到 zip: $ZIP_PATH"
  exit 1
fi

if ! command -v unzip >/dev/null 2>&1; then
  echo "[INFO] unzip 未安装，正在安装..."
  yum install -y unzip
fi

if ! command -v pm2 >/dev/null 2>&1; then
  echo "[ERROR] 未找到 pm2，请先安装 pm2 (npm i -g pm2)"
  exit 1
fi

STAMP="$(date +%F-%H%M%S)"
BACKUP_DIR="${TARGET_DIR}_backup_${STAMP}"
TMP_DIR="/tmp/kitchen_deploy_${STAMP}"

echo "[INFO] 部署开始: $STAMP"
echo "[INFO] ZIP: $ZIP_PATH"
echo "[INFO] TARGET: $TARGET_DIR"

mkdir -p "$TMP_DIR"
unzip -o "$ZIP_PATH" -d "$TMP_DIR" >/dev/null

# 识别 local-server.js 所在目录（兼容 zip 多包一层目录）
APP_DIR="$(find "$TMP_DIR" -maxdepth 6 -type f -name "local-server.js" -printf '%h\n' | head -n 1 || true)"
if [[ -z "$APP_DIR" ]]; then
  echo "[ERROR] 在 zip 中未找到 local-server.js，请检查打包内容。"
  rm -rf "$TMP_DIR"
  exit 1
fi

if [[ -d "$TARGET_DIR" ]]; then
  cp -a "$TARGET_DIR" "$BACKUP_DIR"
  echo "[INFO] 已备份旧版本: $BACKUP_DIR"
fi

rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"
cp -a "$APP_DIR"/. "$TARGET_DIR"/

if [[ ! -f "$TARGET_DIR/local-server.js" ]]; then
  echo "[ERROR] 发布后仍未找到 $TARGET_DIR/local-server.js"
  rm -rf "$TMP_DIR"
  exit 1
fi

echo "[INFO] 重启 PM2 应用: $PM2_APP_NAME"
if pm2 describe "$PM2_APP_NAME" >/dev/null 2>&1; then
  pm2 restart "$PM2_APP_NAME" --update-env
else
  PORT="$PORT" HOST="$HOST" pm2 start "$TARGET_DIR/local-server.js" --name "$PM2_APP_NAME" --update-env
fi
pm2 save >/dev/null

echo "[INFO] 本机健康检查:"
curl -I "http://127.0.0.1:${PORT}" || true
curl -I "http://127.0.0.1" || true
pm2 status "$PM2_APP_NAME" || true

rm -rf "$TMP_DIR"
echo "[OK] 部署完成。"
