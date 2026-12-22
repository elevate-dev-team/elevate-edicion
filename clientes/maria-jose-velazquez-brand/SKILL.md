---
name: maria-jose-velazquez-brand
description: Identidad visual para video de María José "Majo" Velázquez (MJV), Realtor colombiana en el suroeste de Florida (Naples, Estero, Lehigh Acres, Fort Myers; broker Mato Realty; host de Airbnb; USD, español neutro). Montserrat con contraste de pesos (SemiBold blanco en los subtítulos de 1–3 palabras, Black coral en la palabra clave, golpes y precios, interletrado e interlineado apretados) y Playfair Display Italic en arena como acento para la frase emocional y su nombre (eco de su firma en cursiva), placas navy noche, cajas de datos en azul Mato, paleta Gulf navy + coral (navy #0E1B3D, azul Mato #1F3B8C, arena #F2E8DA, coral #F26B5B, blanco), sin dorado para no confundirla con los otros realtors de Florida, más las portadas aprobadas de Facebook y WhatsApp (foto de Orlando con velo navy, nombre en Playfair arena y "ASESORA INMOBILIARIA · NAPLES, FLORIDA" en coral) y las destacadas de Instagram (íconos coral metalizado sobre azul Mato). Incluye el sistema de carruseles 4:5 con video (§10, aprobado 22-12: Bingo del diciembre colombiano en Florida). Los reels y la pauta siguen con la identidad propuesta el 16-12-2026, sin piezas aprobadas todavía. Se usa junto con la skill edicion-reels-base (reglas obligatorias). Usar SIEMPRE que se edite, subtitule, anime o diseñe cualquier pieza de María José Velázquez / Majo Velasquez / MJV / bienesyraicesflorida (reels, pauta de propiedades, portadas, carruseles), o cuando el usuario diga "editá el video de Majo", "video de MJV", "con la marca de Majo", aunque no mencione la skill.
---

# María José "Majo" Velázquez (MJV) — Marca para video

Reglas obligatorias (márgenes, cara, audio, fin al terminar de hablar, revisión): skill **`edicion-reels-base`**, siempre. Portadas: **`portadas-reels`** + la sección 5 de esta skill. Acá va solo lo propio de la clienta.

- Clienta: **María José Velázquez ("Majo")**, Realtor en el **suroeste de Florida** (Naples, Estero, Lehigh Acres, Fort Myers; tel. 239), broker **Mato Realty**, también host de Airbnb. Instagram `@bienesyraicesflorida`. Siglas de archivos: **MJV**.
- Vocera: ella, a cámara (selfie o trípode, en casa o en el auto) y caminando propiedades.
- Público y lugar: hispanos que compran, venden o invierten en SW Florida, muchos colombianos. **El stock tiene que parecer de ahí**: casas de una planta con techo de teja y garage, canales, palmeras, golfo, Naples / Cape Coral. Moneda: **USD**.
- Tono: colombiana, español neutro con tuteo ("tú", "quieres"); usa términos en inglés del rubro (taxes, closing, open house, homestead). Respetarlos en los subtítulos.
- Carpeta: `{CARPETA_CLIENTE}/` → `01 REELS/<NN Mes>/<DD-MM MJV Título>/` con `VIDEOS/ VOZ/ MUSICA/ PORTADA/ PROYECTO/ RECURSOS/` (hay una plantilla `01 REELS/000/`). Carruseles en `02 CARROUSEL/`, YouTube en `03 YOUTUBE/`, loops en `04 LOOP/`.
- Identidad de marca: `{CARPETA_CLIENTE}/00 IMAGEN DE MARCA/` (IDENTIDAD.md, paleta PNG de Coolors y Word de tipografías).
- Logo: no hay logo propio. El de Mato Realty **no** va en los reels salvo pedido.

## 1. De dónde sale la identidad
No hay manual. Se definió con Tomi el 16-12-2026 mirando su Instagram:
- Navy porque es el color de **Mato Realty** y ya aparece en sus flyers (SOLD, Open House, Just Listed).
- **Coral** en vez de dorado porque BGR, AP, ARO e ISM ya usan navy + dorado. El coral sale de su "Just closed".
- Playfair Italic como eco de su firma en cursiva "Majo Velasquez".
- Sus subtítulos de hoy (condensadas en mayúscula, cajas violetas, amarillo) **no** se mantienen.

## 2. Tipografía — Montserrat + Playfair Display Italic
Archivos en `assets/fonts/` (las dos con licencia OFL; también están en Canva). Interletrado −2 % del cuerpo en Montserrat, interlineado de títulos 0,85–0,9 (las líneas casi se tocan).

| Uso | Fuente y peso |
|---|---|
| Subtítulo base | Montserrat SemiBold |
| Palabra clave del subtítulo, cifras, nombres | Montserrat Black |
| Títulos-golpe / CTA | Montserrat Black |
| Precio | Montserrat Black (`USD` en SemiBold, más chico) |
| Bajada, datos chicos | Montserrat Medium |
| Acento: frase emocional, su nombre | Playfair Display SemiBold Italic |

Playfair nunca va en los subtítulos: solo una frase corta por golpe.

## 3. Color — Gulf navy + coral
`assets/paleta.png` (con usos) y el PNG de Coolors en `00 IMAGEN DE MARCA`.

| Nombre | HEX | Uso en video |
|---|---|---|
| Navy noche | `#0E1B3D` | Placas, fondos, velos parciales, texto sobre arena |
| Azul Mato | `#1F3B8C` | Cajas de datos, pastillas (zona, m², habitaciones) |
| Arena | `#F2E8DA` | Fondos claros, acento Playfair, bajadas |
| Coral | `#F26B5B` | **Solo acento**: palabra clave, precios, subrayado. Nunca de fondo grande |
| Blanco | `#FFFFFF` | Subtítulos |

## 4. Sistema de texto y acabado (propuesto)
- **Subtítulos:** 1–3 palabras, Montserrat SemiBold **58–64 px** blanco, minúscula, sombra suave negra 40 % (sin caja). Palabra clave en **Black coral**, máximo una por pantalla. Entrada: pop corto (escala 90→100 % en 4 frames). La posición la manda la base.
- **Títulos-golpe:** Montserrat Black 110–150 px, blanco o coral, apilados con interlineado 0,85; arriba o abajo una frase en Playfair Italic arena ~70 px ("antes de comprar"). Título *o* subtítulo, no los dos.
- **Precio y datos:** `USD 385,000` en Montserrat Black coral con contador; datos (3 hab · 2 baños · 1,415 sqft) en pastillas azul Mato con texto blanco Medium.
- **Su nombre:** "Majo Velázquez" (con z y tilde, como en las portadas) en Playfair arena, solo en presentación o cierre.
- **Transición de la casa:** whip / zoom-blur corto en los cambios de ambiente y destello cálido suave en el golpe del precio.
- **Música y SFX:** pop / house tropical suave para redes, corporate cálido para pauta; swoosh en las transiciones, CashMoney en el precio. Niveles: los de la base.
- **Stock / B-roll:** sus propias propiedades y recorridos primero; si falta, stock de SW Florida (ver arriba).

## 5. Portadas
Sin portadas propias que analizar todavía (las de su Instagram son frames con subtítulos viejos o flyers de Mato). Propuesta para la primera:
- Majo recortada con más exposición que el fondo, texto debajo del mentón dentro del cuadrado central.
- Lockup: frase en Playfair Italic arena chica arriba + golpe en Montserrat Black blanco con la palabra clave en coral; degradé navy abajo.
- Pauta de propiedad: la casa de fondo, precio en coral.
Cuando haya 4–5 portadas aprobadas, rehacer esta sección según `portadas-reels` §0. (Las portadas de Facebook/WhatsApp y las destacadas están en la §9.)

## 6. Referencias aprobadas (REFERENCIA, no fórmula)
- **A. Carrusel de Navidad con video** (`{CARPETA_CLIENTE}/02 CARROUSEL/12 DICIEMBRE/22-12 MJV CARRUSEL NAVIDAD MAJO`, aprobado por el editor el 2026-12-22 a la primera): 3 placas 4:5 con motion y música, sin voz. Primera pieza hecha con esta identidad. Detalle en la §10.

Reels y pauta: todavía ninguna. La primera que se apruebe se suma acá con su carpeta, duración y qué funcionó.

## 7. Ideas que pueden sumar (opcionales, a criterio)
- Pin de mapa de SW Florida (Naples / Estero / Lehigh Acres) en navy con la zona en pastilla azul Mato.
- Sello "SOLD" / "Just closed" en coral para los cierres, reinterpretando sus flyers.
- Para contenido de Airbnb / renta corta: placa arena con ingresos en coral.

## 8. Correcciones de la clienta
(Vacío. Cada corrección que valga solo para Majo va acá con fecha y pieza.)

## 9. Redes: portadas de Facebook / WhatsApp y destacadas (aprobadas 16-12-2026)
Archivos en `assets/redes/`. Editables en la carpeta de Canva "MJV Portadas (Majo Velasquez)".

| Pieza | Archivo | Medida |
|---|---|---|
| Portada de Facebook | `portada-facebook.png` (fondo solo: `fondo-facebook.png`) | 1640×624 |
| Portada de WhatsApp | `portada-whatsapp.png` (fondo solo: `fondo-whatsapp.png`) | 1920×1080 |
| Destacadas de Instagram | `destacadas/01-casa … 05-llave.png` | 1080×1080 |

- **Portadas FB/WA:** foto aérea de Orlando al atardecer a sangre, con velo navy `#0E1B3D` sólido hasta ~1/3 del ancho y que se abre recién hacia el 85 % (que tape toda la bajada; 16-12 se corrió porque "Naples, Florida" no se leía) (el sol y los edificios quedan a la vista). Texto a la izquierda, centrado en su bloque: **"Majo Velázquez"** en Playfair Display regular (no itálica) arena `#F2E8DA` (112 px en FB, 130 px en WA) y debajo **"ASESORA INMOBILIARIA · NAPLES, FLORIDA"** en Montserrat SemiBold coral `#F26B5B`, 22/26 px (no más ancha que el nombre; ciudad en inglés: Naples, nunca Nápoles), interletrado amplio (0,3). Nada más: sin teléfono ni logo.
- **Destacadas:** ícono en coral metalizado (cobre rosado, con brillo) sobre azul Mato `#213C8D` con destellos blancos en las esquinas sup. izq. e inf. der. Íconos simples y llenos, dentro o como círculo: casa, documento, info, persona, llave. Una destacada nueva sigue el mismo tratamiento: la 05-llave (16-12) se hizo por código con `scripts/destacada_llave.py` (toma el fondo de 03-info, disco de cobre con degradé diagonal medido y la llave calada a 45°); para otro ícono, cambiar el dibujo del calado.
- La foto de perfil la hace Tomi.

## 10. Carruseles (4:5, con video)
Referencia: **22-12 "Bingo del diciembre colombiano en Florida"** (ver §6 A). Tira de las placas 2 y 3 en `assets/carrusel/ref-2212-navidad.jpg` (cartón sin marcar, a medio marcar y cierre); la portada está en `EXPORT/` de la carpeta del cliente, porque lleva la foto de su familia con sus hijas.

**Formato**
- 1080×1350 a 30 fps, un mp4 por placa (8,7 / 17,5 / 13,9 s) más el PNG quieto de cada una. Carpeta: `EXPORT/VIDEO`, `EXPORT/IMAGEN`, `PROYECTO`, `MUSICA`, `IMAGENES`.
- El **cuadro 0 de cada placa ya tiene que decir algo**, porque es lo que se ve al deslizar: portada completa en la 1, cartón entero en la 2, título + objeto en la 3. Nunca un fondo vacío.
- Los objetos que entran no pasan por encima del título (la valija caía sobre el texto y se cambió: ya está en su lugar y se sacude).

**Sistema visual**
- Fondo navy con degradé radial a azul (PNG fijo con grano, `fondo.png`) y contenido entre x 36 y 1044.
- Títulos en Montserrat Black blanco con la clave en **coral** (58–98 px) + una línea en Playfair Italic arena (58–88 px). Bajada en SemiBold blanco. Firma "Majo" en Playfair Italic arena, 122 px, que se escribe de izquierda a derecha.
- **Portada:** foto propia de Majo a sangre abajo, fundida a navy arriba donde va el título; pastilla coral con texto navy y flecha en círculo navy abajo. Preferir una foto real de su carpeta `00 IMAGEN DE MARCA/01. FOTOS PRIMERA PUBLICACIÓN` antes que stock. Si aparecen sus hijas o su pareja, avisar para que ella confirme.
- **Lista larga como cartón o grilla:** panel arena, tarjetas blancas con número azul, ícono de línea azul con un detalle coral y texto Bold navy de 29 px en 2–3 renglones cortados a mano. Al marcarse, la tarjeta pasa a azul Mato con texto blanco y tilde coral. El texto se lee siempre, marcado o no.
- **Ilustración que cuenta la frase** (la Navidad en la maleta → valija que se abre y sale una palmera con luces). En piezas navideñas se admiten el verde de la palmera y el amarillo cálido de las luces, fuera de paleta y solo ahí.
- Detalles navideños: guirnalda de luces arriba que titila con la música y confeti en el remate.

**Ritmo y audio**
- Todo cae en la grilla de la música y cada placa arranca en el comienzo de una frase del tema. El chiste del guion marca el ritmo ("se vale hacer trampa" → las últimas 8 casillas van al doble de velocidad).
- *Christmas Gifts* (Mixkit 862, instrumental, 110 BPM, fase 0,511 s): arranques en los tiempos 59, 75 y 211; el golpe final es el tiempo 235. SFX: pop, click, swoosh y whoosh. Master −11 LUFS, pico ≤ −1 dBFS.

**Código:** `template/mjv2212nav/` (Remotion: comps `P1`–`P3`, prop `fijo` para el PNG; `mezcla.py` arma el audio). Las fuentes salen de `assets/fonts/`; la foto de portada va como `familia.jpg` en la carpeta pública.
