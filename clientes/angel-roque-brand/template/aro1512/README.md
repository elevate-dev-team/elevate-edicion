# ARO 15-12 video gráfico en Remotion (referencia)

"Si vas a comprar casa en 2027, cuidado con las compras de diciembre...": 24,7 s, sin voz, aprobado el 2026-12-15. Sirve como punto de partida, no como plantilla cerrada.

- `Video.tsx`: cajas de los loops ARO (`Box`), fondo navy con bokeh (`NavyBG`), transición zoom-blur (`ZoomT`) y los componentes de motion (calendario, tarjeta, sobre, celular, reporte, velocímetro, lupa, burbuja). Los cortes de escena salen de la grilla de *Evergreen* (`SC`, período 0,5715 s). Composiciones: `ARO1512`, `ARO1512G` (con guías de zona segura) y `ARO1512PORTADA`.
- Espera en el `--public-dir` las fuentes Montserrat en `fonts/` y el clip de la escena 1 en `bg1.mp4` (1080×1920, 25 fps, sin audio).
- `mezcla.py <carpeta_sfx> <musica.mp3> <salida.wav> [frame_del_beep]`: música desde `MUSIC_FROM` con −6 dB, y cada SFX con su pico en el cuadro del evento (picos medidos en `PEAK`, `SFX_GAIN` = +7 dB). Los SFX se pasan antes a WAV 48 kHz en float con nombres cortos (`tc14.wav`, `pop.wav`, …).
- Para otro video gráfico, cambiar `TXT`, `BOX2`, los tiempos de `SC` (medir la grilla del tema nuevo) y las escenas.
