#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(node -p "require('${ROOT_DIR}/komari-plugin.json').version")"
OUT_DIR="${ROOT_DIR}/dist"
OUT_ZIP="${OUT_DIR}/komari-plugin-zen-admin-v${VERSION}.zip"

mkdir -p "${OUT_DIR}"
rm -f "${OUT_ZIP}"

cd "${ROOT_DIR}"
zip -r "${OUT_ZIP}" komari-plugin.json script.js pages/index.html

echo "Built: ${OUT_ZIP}"
unzip -l "${OUT_ZIP}"
