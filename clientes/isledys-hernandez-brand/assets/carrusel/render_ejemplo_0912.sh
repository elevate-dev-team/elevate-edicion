#!/bin/zsh
# Chrome no abre file:// con "¿" en la ruta: se renderiza por el enlace R (crear con ln -sfn si falta)
cd "${0:A:h}"; R=${TMPDIR:-/tmp}/ism_carrusel_render
ln -sfn "${0:A:h}" "$R"
python3 generar.py || exit 1
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p png
for n in 1 2 3 4; do
  sed "s|</head>|<style>.placa{display:none}#p$n{display:block}</style></head>|" placas.html > _p$n.html
  "$C" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 \
    --window-size=1080,1350 --screenshot="${0:A:h}/png/$n.png" "file://$R/_p$n.html" 2>/dev/null
  rm _p$n.html
done
ffmpeg -loglevel error -y -i png/1.png -i png/2.png -i png/3.png -i png/4.png -filter_complex "[0][1][2][3]hstack=4" hoja.png
sips -Z 2400 hoja.png --out hoja.jpg -s format jpeg >/dev/null
echo listo
