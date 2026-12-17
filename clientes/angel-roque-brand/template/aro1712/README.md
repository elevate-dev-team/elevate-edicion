# ARO 17-12 video gráfico sin Kling en Remotion (referencia)

"¿Vas a salir a ver casas con un realtor? Antes te va a pedir que firmes algo...": 24,84 s, sin voz, aprobado el 2026-12-17. Misma base que `aro1512/` (`Box`, `NavyBG`, `ZoomT`, `usePop`).

- Novedades de `Video.tsx`: `Desk` (foto fija de mesa con Ken Burns, `zoomTop` para reencuadrarla en otra escena), `Doc` (hoja "ACUERDO" con filas Agente / Compensación / Duración / Terminación y firma que se dibuja), `Puerta` (rotateY con candado y luz cálida), `LupaMango` (lupa que agranda una copia recortada de la tarjeta) y `Calendario` con rango resaltado. `Box` acepta `note` para la fuente en chico ("Fuente: Florida Realtors").
- Música *Dude* (Mixkit 1190), 100 BPM: `P = 0,5991`, `BEATS` en tiempos de la grilla y `MUSIC_FROM` calculado para que el golpe final del tema (104,79 s) caiga en el último corte (`HIT`).
- `--public-dir` con `fonts/` (Montserrat) y `mesa.jpg` (1080×1920 o mayor).
- `mezcla.py <carpeta_sfx> <musica.mp3> <salida.wav>`: mide el pico de cada SFX solo (argmax) y lo pone en el cuadro del evento; música −6 dB, SFX +7 dB, fade final 0,5 s. Master: `volume=8dB,alimiter=limit=0.8` → −11,1 LUFS / −1,2 dBFS.
