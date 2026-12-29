#!/bin/zsh
# Chrome headless → png/1..4.png + hoja.png. Renombrar: generar_ejemplo_2912.py → generar.py. Si la ruta tiene "¿", usar el enlace de render_ejemplo_0912.sh
cd "${0:A:h}"; python3 generar.py || exit 1
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p png
for n in 1 2 3 4; do
  sed "s|</head>|<style>.placa{display:none}#p$n{display:block}</style></head>|" placas.html > _p$n.html
  "$C" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 \
    --window-size=1080,1350 --screenshot="$PWD/png/$n.png" "file://${PWD// /%20}/_p$n.html" 2>/dev/null
  rm _p$n.html
done
ffmpeg -loglevel error -y -i png/1.png -i png/2.png -i png/3.png -i png/4.png -filter_complex "[0][1][2][3]hstack=4" hoja.png
echo listo
