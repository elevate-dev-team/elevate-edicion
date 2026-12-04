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
