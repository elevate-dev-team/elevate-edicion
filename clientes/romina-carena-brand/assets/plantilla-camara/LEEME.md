# Plantilla reel a cámara con tomas sin imagen (pieza M, 15-12 Art Basel)
Reel orgánico a cámara en exterior (plano fijo en trípode, Romina lejos), con tomas cuya imagen salió tapada (solo audio) que van en off sobre B-roll.
- `cortes.py`: tomas recortadas por palabra alineada (MMS) + energía; silencios ≥ 0,18 s en off y ≥ 0,22 s a cámara (un salto por 0,15 s no vale); solo silencios entre palabras (una "s" suave no es silencio). `EXPORT=1` → montaje + voz cruda montada para el editor.
- `estructura.py`: export de estructura con el B-roll encima (sin subs, títulos ni música).
- `palabras.py` → `gen.py`: planos con zoom anclado a los ojos (`track_cara.swift` de la base, sirve con lentes de sol), mentón y tope del pelo por cuadro, subtítulos → `data.json` / `subs.json`.
- `Video-camara.tsx`: títulos en el cielo sobre la cabeza (posición desde `TOP`), golpes Birthstone + Black sobre B-roll, caja salvia sobre fondos claros, CTA al pecho, light leaks y zoom-blur.
- `mezcla.py [REL MASTER voz.wav]`: voz + música con hueco de EQ + SFX con el pico alineado, master −11.
- `boca.swift`: apertura y ancho de boca por cuadro para elegir frames de portada (sonrisa = boca cerrada y ancha).
- `portada.py`: sistema J con la imagen bajada (`DY`) y el hueco de arriba relleno con cielo estirado y desenfocado.
Rutas absolutas de la máquina de Tomi: cambiarlas antes de usar.

## `motion-1012/` (pieza N, 10-12 Weston para los que salimos a correr)
Misma plantilla con motion de marca sobre B-roll propio y una toma con la imagen negra (solo audio) en off:
- `Video-motion.tsx`: pin WESTON · FLORIDA sobre la cabeza (convive con subtítulos), fila de íconos en círculo salvia con borde blanco que se dibujan con cada palabra (correr / caminar / bici), contador "más de 100 ACRES", tres íconos con "+" (deporte + naturaleza + bienestar → "a tu vida COTIDIANA"), títulos en el cielo y ESCRIBIME al pecho. Íconos SVG de línea en `ICON` (pin, correr, caminar, bici, deporte, hoja, corazón).
- `gen.py` / `mezcla.py` / `estructura.py` / `cortes.py`: las versiones de esa pieza (CLIPS con zoom por plano, SFX por evento).
