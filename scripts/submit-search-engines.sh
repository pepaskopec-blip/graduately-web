#!/usr/bin/env bash
# Submit Graduately URLs to major search engines via the IndexNow protocol
# (Seznam.cz, Microsoft Bing -> DuckDuckGo/Yahoo/Ecosia/Qwant/ChatGPT Search, Yandex, Naver).
#
# Run AFTER deploying the updated site (robots.txt, sitemap.xml, and the IndexNow key file)
# to https://graduately.skopec.dev/.
#
# Usage:
#   ./scripts/submit-search-engines.sh
#   ./scripts/submit-search-engines.sh --force   # Skip pre-flight HTTP 200 verification

set -euo pipefail

HOST="graduately.skopec.dev"
BASE_URL="https://${HOST}"
INDEXNOW_KEY="4e8b9c2d7a1f6035e9d4b2c8a7105f3e"
KEY_LOCATION="${BASE_URL}/${INDEXNOW_KEY}.txt"
SITEMAP_URL="${BASE_URL}/sitemap.xml"
FORCE=0

if [[ "${1:-}" == "--force" ]]; then
  FORCE=1
fi

echo "==> Kontrola nasazení na ${BASE_URL}..."
KEY_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "${KEY_LOCATION}")
SITEMAP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "${SITEMAP_URL}")

echo "    IndexNow klíč (${KEY_LOCATION}): HTTP ${KEY_STATUS}"
echo "    Sitemap (${SITEMAP_URL}): HTTP ${SITEMAP_STATUS}"

if [[ "${FORCE}" -eq 0 && ( "${KEY_STATUS}" != "200" || "${SITEMAP_STATUS}" != "200" ) ]]; then
  echo ""
  echo "CHYBA: Nové SEO soubory ještě nejsou nasazené na ${BASE_URL} (očekáváno HTTP 200)."
  echo "Nejprve commitněte a nasaďte změny na produkci, poté tento skript spusťte znovu."
  echo "(Pro vynucené odeslání bez kontroly použijte: $0 --force)"
  exit 1
fi

PAYLOAD=$(cat <<EOF
{
  "host": "${HOST}",
  "key": "${INDEXNOW_KEY}",
  "keyLocation": "${KEY_LOCATION}",
  "urlList": [
    "${BASE_URL}/",
    "${BASE_URL}/privacy.html",
    "${BASE_URL}/terms.html",
    "${BASE_URL}/eula.html"
  ]
}
EOF
)

ENDPOINTS=(
  "IndexNow Global|https://api.indexnow.org/indexnow"
  "Seznam.cz|https://search.seznam.cz/indexnow"
  "Microsoft Bing (DuckDuckGo, Yahoo, Ecosia, Qwant, ChatGPT)|https://www.bing.com/indexnow"
  "Yandex|https://yandex.com/indexnow"
  "Naver|https://searchadvisor.naver.com/indexnow"
)

echo ""
echo "==> Odesílání URL přes IndexNow do vyhledávačů..."
for entry in "${ENDPOINTS[@]}"; do
  NAME="${entry%%|*}"
  URL="${entry##*|}"
  HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" \
    -X POST "${URL}" \
    -H "Content-Type: application/json; charset=utf-8" \
    -d "${PAYLOAD}")
  if [[ "${HTTP_CODE}" == "200" || "${HTTP_CODE}" == "202" ]]; then
    echo "    [OK]   ${NAME} -> HTTP ${HTTP_CODE}"
  else
    echo "    [WARN] ${NAME} -> HTTP ${HTTP_CODE}"
  fi
done

echo ""
echo "==> Hotovo!"
echo "Nezapomeňte také jednou přidat sitemapu (${SITEMAP_URL}) v:"
echo "  - Google Search Console: https://search.google.com/search-console"
echo "  - Bing Webmaster Tools (1-klik import z GSC): https://www.bing.com/webmasters"
echo "  - Seznam Webmaster / Přidat stránku: https://search.seznam.cz/pridej-stranku"
