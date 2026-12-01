#!/usr/bin/env bash
# Carrusel BGR 4:5 (1080×1350). Ver SKILL.md §9.
#   carrusel.sh nuevo  <carpeta>                    crea <carpeta>/proyecto con la plantilla aprobada (01-12 gastos de cierre, 4 placas)
#   carrusel.sh render <carpeta>/proyecto <salida>  saca 01.png… de cada <section id="sN"> + vista-previa.jpg en el proyecto
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
case "${1:-}" in
nuevo)
  P="$2/proyecto"; mkdir -p "$P/img" "$P/fonts"
  cp "$HERE/assets/carrusel/index.html" "$P/"; cp "$HERE/assets/carrusel/img/"* "$P/img/"
  cp "$HERE/assets/fonts/Inter/"*.ttf "$HERE/assets/fonts/Fraunces/"*.ttf "$P/fonts/"
  echo "Proyecto en $P — cambiá los textos de cada <section> y los fondos en img/ (cuadros de sus tomas: ffmpeg -ss 1.5 -i X.MOV -frames:v 1 -q:v 2 img/fondo_X.jpg)";;
render)
  P="$(cd "$2" && pwd)"; O="$3"; mkdir -p "$O"; files=()
  U="file://$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$P/index.html")"
  for n in $(grep -oE 'id="s[0-9]+"' "$P/index.html" | tr -dc '0-9\n'); do
    f="$O/$(printf %02d "$n").png"
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files \
      --virtual-time-budget=6000 --window-size=1080,1350 --screenshot="$f" "$U#$n" >/dev/null 2>&1
    files+=("$f"); done
  in=(); for f in "${files[@]}"; do in+=(-i "$f"); done
  ffmpeg -v error -y "${in[@]}" -filter_complex "hstack=inputs=${#files[@]},scale=-1:600" "$P/vista-previa.jpg"
  echo "${#files[@]} placas en $O";;
*) sed -n '2,4p' "$0"; exit 1;;
esac
