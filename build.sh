#!/bin/sh
# Arma dist/ sólo con el sitio (igual que el build de Netlify): el README, los originales de Img/ y
# odontovip-completo.html no se publican. Reescribe la URL absoluta (canonical, og, JSON-LD, robots, sitemap)
# a SITE_URL; en Cloudflare, por defecto, https://clinica.odontovip.workers.dev/
set -e
rm -rf dist && mkdir -p dist
cp -r index.html robots.txt sitemap.xml assets dist/
cp cloudflare-headers dist/_headers
BASE="${SITE_URL:-https://clinica.odontovip.workers.dev}"
BASE="${BASE%/}/"
echo "Reescrevendo URL absoluta para $BASE"
for f in $(grep -rl 'https://nicolas747ar.github.io/odontovip/' dist --include='*.html' --include='*.xml' --include='*.txt'); do
  sed -i.bak "s|https://nicolas747ar\.github\.io/odontovip/|$BASE|g" "$f" && rm "$f.bak"
done
