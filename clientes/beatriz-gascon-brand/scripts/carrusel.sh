#!/usr/bin/env bash
# Carrusel BGR 4:5 (1080×1350). Ver SKILL.md §9.
#   carrusel.sh nuevo  <carpeta> [taxes]            crea <carpeta>/proyecto: index.html = 01-12 gastos de cierre (o 01-12 taxes si se pasa "taxes");
#                                                   el otro queda al lado como ejemplo-*.html para copiar componentes
#   carrusel.sh render <carpeta>/proyecto <salida>  saca 01.png… de cada <section id="sN"> de index.html (HTML=otro.html para otro archivo) + vista-previa.jpg
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
case "${1:-}" in
nuevo)
  P="$2/proyecto"; mkdir -p "$P/img" "$P/fonts"
  A="$HERE/assets/carrusel"; cp "$A/img/"* "$P/img/"
  if [ "${3:-}" = taxes ]; then cp "$A/ejemplo-taxes.html" "$P/index.html"; cp "$A/index.html" "$P/ejemplo-gastos-cierre.html"
  else cp "$A/index.html" "$P/"; cp "$A/ejemplo-taxes.html" "$P/"; fi
  cp "$HERE/assets/fonts/Inter/"*.ttf "$HERE/assets/fonts/Fraunces/"*.ttf "$P/fonts/"
  echo "Proyecto en $P — cambiá los textos de cada <section> y los fondos en img/ (cuadros de sus tomas: ffmpeg -ss 1.5 -i X.MOV -frames:v 1 -q:v 2 img/fondo_X.jpg)";;
render)
  P="$(cd "$2" && pwd)"; O="$3"; H="${HTML:-index.html}"; mkdir -p "$O"; files=()
  U="file://$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$P/$H")"
  for n in $(grep -oE 'id="s[0-9]+"' "$P/$H" | tr -dc '0-9\n'); do
    f="$O/$(printf %02d "$n").png"
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files \
      --virtual-time-budget=6000 --window-size=1080,1350 --screenshot="$f" "$U#$n" >/dev/null 2>&1
    files+=("$f"); done
  in=(); for f in "${files[@]}"; do in+=(-i "$f"); done
  ffmpeg -v error -y "${in[@]}" -filter_complex "hstack=inputs=${#files[@]},scale=-1:600" "$P/vista-previa.jpg"
  echo "${#files[@]} placas en $O";;
*) sed -n '2,5p' "$0"; exit 1;;
esac
