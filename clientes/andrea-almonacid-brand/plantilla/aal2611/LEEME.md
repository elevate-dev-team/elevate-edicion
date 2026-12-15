# AAL 26-11 "Por qué Bariloche no se cae" — plantilla
Archivos del video aprobado 2026-12-15 (ver SKILL.md §10). Las rutas usan `{CARPETA_CLIENTE}` y `~`: reemplazarlas antes de correr.
- `plan.py` → `plan.json`: clips (hook, stock cortado en la grilla de 112 BPM, consejo, CTA) y punch-ins.
- `voz.py` / `voz_mej.py` / `voz_cruda.py`: voz montada (cadena propia), con la voz mejorada del editor, y voz cruda para mandarle.
- `build_data.py` → `data.json`: ojos por cuadro, subtítulos pegados al mentón o centrados, títulos con los tiempos de sus palabras, marcador de razones.
- `Video.tsx`: composición (Plano, whips, light leaks, títulos y motion de las 3 razones). Archivos de cámara 1440×2560.
- `mezcla.py`: música desde 4,287 s, SFX con el pico en el evento, master −11 LUFS.
