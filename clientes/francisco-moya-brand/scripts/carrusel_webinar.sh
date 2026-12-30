#!/usr/bin/env bash
# Carrusel FM de webinar (estilo "Carruseles pauta", 1080×1440). Ver SKILL.md §15.
#   carrusel_webinar.sh nuevo  <carpeta> [caso|caso6]       crea <carpeta>/proyecto (plantilla = "webinar orgánico 1", 4 placas; con "caso" = "orgánico 2", caso de éxito de 5 placas; con "caso6" = "orgánico 4", caso de éxito de 6 placas)
#   carrusel_webinar.sh render <carpeta>/proyecto <salida>  saca placa-N.png de cada <section id="sN"> + vista-previa.jpg
# Fotos: img/skyline.jpg (tapa) e img/fran.jpg (cierre). Manrope y Montserrat se cargan de Google Fonts (hace falta red).
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
case "${1:-}" in
nuevo)
  P="$2/proyecto"; mkdir -p "$P/img"; T="carrusel-webinar"; [ "${3:-}" = caso ] && T="carrusel-webinar-caso"; [ "${3:-}" = caso6 ] && T="carrusel-webinar-caso6"
  cp "$HERE/assets/$T/index.html" "$P/"; cp "$HERE/assets/$T/img/"*.svg "$P/img/"
  echo "Proyecto en $P — fotos en img/ (HEIC → sips -s format jpeg -s formatOptions 90 -Z 2200 X.HEIC --out img/skyline.jpg) y editá las <section> de index.html";;
render)
  P="$(cd "$2" && pwd)"; O="$3"; mkdir -p "$O"; files=()
  for n in $(grep -oE 'id="s[0-9]+"' "$P/index.html" | tr -dc '0-9\n'); do
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --virtual-time-budget=6000 --window-size=1080,1440 --screenshot="$O/placa-$n.png" "file://$P/index.html#$n" >/dev/null 2>&1
    files+=("$O/placa-$n.png"); done
  in=(); for f in "${files[@]}"; do in+=(-i "$f"); done
  ffmpeg -v error -y "${in[@]}" -filter_complex "hstack=inputs=${#files[@]},scale=-1:576" "$O/vista-previa.jpg"
  echo "${#files[@]} placas en $O";;
*) sed -n '2,5p' "$0"; exit 1;;
esac
