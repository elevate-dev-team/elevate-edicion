#!/bin/zsh
# Renderiza las 6 placas a PNG 1080x1080 y arma la hoja de revisión
cd "${0:A:h}"
python3 generar.py || exit 1
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="${0:A:h}/png"; mkdir -p "$OUT"
for n in 1 2 3 4 5 6; do
  sed "s|</head>|<style>.placa{display:none}#p$n{display:block}</style></head>|" placas.html > _p$n.html
  "$C" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 \
    --window-size=1080,1080 --screenshot="$OUT/$n.png" "file://${0:A:h}/_p$n.html" 2>/dev/null
  rm _p$n.html
done
cat > _hoja.html <<EOF
<html><body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(3,1080px);gap:30px;padding:30px">
<img src="png/1.png"><img src="png/2.png"><img src="png/3.png"><img src="png/4.png"><img src="png/5.png"><img src="png/6.png"></body></html>
EOF
"$C" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=2000 \
  --window-size=3330,2250 --screenshot="${0:A:h}/hoja.png" "file://${0:A:h}/_hoja.html" 2>/dev/null
rm _hoja.html
sips -Z 1800 hoja.png --out /private/tmp/claude-501/s/759171858847/scratchpad/hoja6.jpg -s format jpeg >/dev/null
echo listo
