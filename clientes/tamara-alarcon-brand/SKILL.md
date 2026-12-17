---
name: "tamara-alarcon-brand"
description: "Marca y estilo de edición de Tamara Alarcón (TA), AP Propiedades en Canning–San Vicente–Guernica: Gibson (subtítulos y rótulos) + Amandine (portadas y resaltados) de Adobe Fonts, subtítulos palabra por palabra en un renglón, títulos café con glow y barra café, rótulos de nombre y rol del equipo, motion de marca liviano en café/lino (checklist, sellos, navegador con el padrón de martilleros, íconos centrados debajo del subtítulo) que nunca tapa a Tamara, paleta café/beige, música corporate, portadas con el texto arriba de la cabeza y golpe café con contorno blanco, y carruseles 4:5 (1080×1350) con plantilla aprobada (01-12 "Compraste el lote" y 07-12 "Construir por etapas": foto a sangre con velo café, golpe Gibson Heavy en degradé blanco→beige, texto en caja café con claves en Bold beige, número o ícono en círculo beige). Usar junto con edicion-reels-base."
---

# Tamara Alarcón (TA) — Marca para video

Reglas obligatorias (márgenes, cara, audio, música, fin al terminar de hablar, revisión): skill **`edicion-reels-base`**, siempre. Portadas: **`portadas-reels`** + la sección 5 de esta skill. Acá va solo lo propio de Tamara.

- Cliente: **Tamara Alarcón Patek**, martillera, **AP Propiedades** ("Alarcón Patek Propiedades"). Barrios cerrados de gama media en el corredor **Canning – San Vicente – Guernica** (Horizontes al Sur, Terralagos). Vive en San Martín de los Andes (Patagonia); graba en Buenos Aires o en la Patagonia. Siglas de archivos: **TA**.
- Vocera: Tamara sola, a cámara (interior con madera y plantas, o exterior/galería). A veces **no se graba** y manda solo la voz en off (`VOZ/`, ya limpiada con Adobe): ver la referencia C. A veces graba **otra chica** (entrevistas a desarrolladores): ver la referencia D.
- **Equipo** (13-10): Noa (portales y contenido), Gise, Vale, Paz, Estefi, Joha (Johanna) y Ro (asesoras comerciales / visitas). Tamara lidera la negociación y la documentación. Sus clips llegan en `VIDEOS/` con el nombre de cada una (horizontales y en HDR casi todos; Ro todavía no tiene clip).
- Tono: cercano, didáctico, nada de hype. **Rioplatense con voseo** ("querés", "contactame", "pedime"). Respetarlo tal cual en los subtítulos.
- Moneda: **USD** para propiedades (`USD 199.000`). Nada de cifras inventadas: si dice un monto sin cifra, no se muestra.
- CTA habitual: "contactame y charlamos" / "pedime asesoramiento". A veces sin CTA.
- Carpeta: `{CARPETA_CLIENTE}/01 REELS/<MES>/<DD-MM TA Título>/` con `VIDEOS/ VOZ/ RECURSOS/ MUSICA/ PROYECTO/ PORTADA/ LISTOS/`. El final va en `LISTOS/` con el nombre de la carpeta `.mp4`.
- Formato: 1080×1920, **30 fps**, 20–55 s.
- Logo: no se usa. Placa final: no.
- **Videos simples**: a cámara (o voz en off) + B-roll de apoyo. Nada de motion recargado. Cuando el editor pide motion (21-11), va el de la sección "Motion de marca": títulos en el aire arriba de la cabeza, íconos centrados **debajo del subtítulo** (14-11) o en placas lino, nunca encima de la cara.
- **Sincronía de los crudos** (21-11): en las tomas de iPhone la voz llega **~70 ms antes** que los labios (mediana −73 ms en las P/B/M, medido a 60 fps; el mismo problema que AR 05-10). Medirlo en cada video y corregirlo adelantando la imagen (21-11: `SYNC_FR = 2` en el `srcFrame` de Remotion), sin mover voz, subtítulos ni SFX.

## 1. El manual vs. los videos
Del manual hay **paleta** (`00 IMAGEN DE MARCA/Tamara alarcon paleta.png`, Coolors) y **fuentes** (`00 IMAGEN DE MARCA/FUENTES TAMARA ALCON.docx`). La identidad para video sale de las piezas aprobadas (sección 6).

## 2. Tipografía — Gibson + Amandine (Adobe Fonts)
Corrección del usuario (2026-10-22, TA 13-10): **Tamara NO usa Montserrat** (la versión anterior de esta skill lo decía y estaba mal). El documento de fuentes de la marca dice:
- **Gibson** (<https://fonts.adobe.com/fonts/gibson>): subtítulos, rótulos, bajadas de títulos.
- **Amandine** (<https://fonts.adobe.com/fonts/amandine>): portadas y resaltados.

Las dos son de **Adobe Fonts**: cada editor las activa con su cuenta de Creative Cloud. **No se copian al repo.** Activadas, quedan en `~/Library/Application Support/Adobe/CoreSync/plugins/livetype/.r/` con nombre numérico (buscar el archivo por su nombre interno, ej. con CoreText `CTFontManagerCopyAvailablePostScriptNames`). En Remotion se cargan desde el sistema, sin copiar el archivo: `new FontFace('Gib', "local('Gibson-SemiBold')", {weight: '600'})`; en PIL, con la ruta del `.otf` de `livetype/.r/`. Si una no está activada, avisar al editor antes de reemplazarla.

| Uso | Fuente / peso |
|---|---|
| Subtítulo | Gibson **SemiBold** (600) |
| Línea de contexto de un título, rol del rótulo | Gibson **Light** (300) |
| Título-golpe, nombre del rótulo | Gibson **Heavy** (800) — o Amandine para resaltados cuando esté activada |
| Bajadas de portada | Gibson **Bold** (700) |

Interletrado apenas negativo en títulos (−0,02 em) e interlineado ~0,98 en las líneas Heavy apiladas.

> Amandine todavía no se probó en un video (en 13-10 no estaba sincronizada y todo quedó en Gibson; el usuario aprobó así). Al usarla, mostrar una prueba antes de renderizar.

## 3. Color
| Nombre | HEX | Uso en video |
|---|---|---|
| Café | `#462F22` | Color de marca oscuro. Títulos-golpe, nombres de los rótulos, barras de revelado |
| Café grisáceo | `#3A332E` | Contorno de subtítulos; golpe de portada con contorno blanco |
| Arena | `#9A886F` | Acentos secundarios, íconos |
| Beige | `#D2C3B7` | Círculos de íconos (check), palabra destacada clara en títulos |
| Lino | `#E8E0D9` | Fondos claros, placas suaves |
| Blanco | `#FFFFFF` | Subtítulos, glow de títulos, bajadas |

Nada fuera de la paleta (ni amarillos ni azules de acento).

## 4. Sistema de texto y acabado

### Subtítulos (el sello de Tamara) — renglón que se arma palabra por palabra
- **Un solo renglón** por frase corta (1–5 palabras, ≤ ~26 caracteres, ≤ ~720 px de ancho). El renglón se corta en pausas y puntuación.
- Las palabras **aparecen a medida que se pronuncian**, sumándose al renglón: "Cuando" → "Cuando una" → "Cuando una publicidad". Aparición **en corte seco** (un frame, sin pop ni fade), clavada al arranque de cada palabra con la alineación forzada de la base.
- **El renglón se centra con su ancho FINAL** en x = 540 y las palabras se van revelando de izquierda a derecha desde ese punto. No se re-centra mientras crece.
- Cuando arranca la frase siguiente, el renglón anterior desaparece entero (corte seco).
- Estilo: Gibson SemiBold **~58 px**, blanco, en minúscula como se habla, **contorno fino café `#3A332E` ~3 px** + sombra suave (negro 60 %, desplazada ~3/4 px, desenfoque ~4 px). Sin caja.
- Posición: la de la base (pegado debajo de la cara; sobre B-roll, centrado y corrido lo mínimo para no tapar caras, medidas con Vision por plano).

### Títulos
Se usan 1–3 por video para el concepto clave. Título **o** subtítulo, nunca los dos.
- **Título-golpe:** Gibson Heavy en MAYÚSCULAS, color café, con **glow blanco difuso**. Encima y debajo, líneas de contexto en Gibson Light blanca que entran palabra por palabra (ej. "hay un / **EQUIPO** / humano / comprometido con tu sueño").
- **Entrada de la casa:** una **barra café** sólida barre de izquierda a derecha y va descubriendo el golpe (~0,25 s).
- **Variante frase + palabra fuerte:** contexto en Light blanca, palabra clave en Heavy beige `#D2C3B7` con sombra café ("se trata del / *estilo de vida* / que vas a empezar a construir"), que cae a su lugar con un leve desplazamiento vertical.
- Sobre B-roll con personas, el título va arriba de las cabezas (medidas), no encima.

### Entrevistas a terceros (desarrolladores, 09-11)
- **Preguntas = títulos numerados** sobre el plano abierto de los dos ("1. ¿qué / **UNIDADES** / tiene?"), en la mesa, debajo de las cabezas. La que pregunta está lejos del micrófono y casi no se entiende: el título cubre lo que pregunta (sin subtítulo) y puede quedarse ~0,5 s sobre el arranque de la respuesta si el entrevistado repite la pregunta ("se puede financiar…").
- Respuestas: el entrevistado se **reencuadra** (zoom 1,5 con los ojos en ~x 330 / y 700): es un cambio de persona respecto del plano de la pregunta, no un punch del mismo speaker. Los cortes dentro de una respuesta caen bajo B-roll.
- **Zócalo del entrevistado** con nombre y empresa (09-11: "SERGIO MAYOR / Mayor Desarrollos", estilo de los rótulos de nombre, abajo con el borde en y 1440) cuando arranca su primera respuesta, hasta el primer B-roll. **Pedir el nombre antes de armarlo**: nunca un zócalo provisorio con "NOMBRE" (corrección del usuario, 2026-11-02).
- **Las preguntas terminan completas** (corrección del usuario, 2026-11-02: "a ella no se le termina de entender… dale ese espacio"): la que pregunta cae en volumen al final y la alineación cierra la última palabra antes de tiempo. Medir la cola con la energía en banda de voz (250–3500 Hz) y dejar ~0,1 s después; entre pregunta y respuesta, ~0,2–0,4 s.
- **Ritmo de las respuestas**: el entrevistado hace pausas de 0,5–1,5 s a mitad de frase ("cocheras para… los departamentos", "un espacio de… parrillas"); se recortan a ~0,15 s (corrección del usuario, 2026-11-02: "tenés que darle ritmo al audio"). Buscar todas las pausas > 0,4 s en lo que queda y no cortar nunca la cola de una frase ("en el sector trasero" entera). Si el recorte cae sobre el entrevistado a cámara, punch de zoom (1,5 → 1,64); bajo B-roll no hace falta. Verificar transcribiendo de nuevo la voz montada.
- **Voz original, no Adobe** (corrección del usuario, 2026-11-02: "capaz el Adobe Podcast ha deformado algunas palabras", "no termina de modular"): `voz_cadena.py` normal, con un tramo por cada pregunta y cada respuesta para que la que pregunta quede al mismo nivel; música a −19 dB bajo la voz. La oficina tiene ruido de fondo (~7 dB bajo la voz): se acepta.
- Un subtítulo que termina justo cuando entra el título de la pregunta siguiente se muestra hasta ese momento (en v1 "tres y cuatro ambientes" desaparecía entero).
- B-roll: **renders del desarrollador** con movimiento (Ken Burns) para unidades, fachada, cocheras y azotea; stock conceptual (billetes argentinos, calculadora, firma) solo para la financiación. Clips de obra o unidades terminadas que no se sabe si son del proyecto, afuera hasta que se confirme.
- Selfies con un cartel detrás grabadas con la cámara frontal: **espejarlas** (`hflip`) para que el cartel se lea al derecho.

### Rótulos de nombre y rol (videos del equipo, 13-10)
- Nombre en Gibson Heavy 120 px café con glow blanco y barra café; debajo, el rol en Gibson Light 50 px blanco que entra palabra por palabra. Bloque centrado en x = 540, **abajo, con el borde inferior en y ≈ 1420–1440** (límite de la zona segura).
- **Separado de los subtítulos**: el rótulo abajo y los subtítulos de ese plano subidos (corrección del usuario, 2026-10-22: el nombre de NOA "se confunde con los subtítulos"; se bajó el rótulo a 1440 y se subieron los subtítulos de 818 a 690). Un rótulo convive con los subtítulos (es un tag informativo).
- Si se nombra a alguien que no tiene clip, **igual va en el rótulo** con quien comparte el plano: "**JOHA Y RO** / Asesoras comerciales" (corrección del usuario, 2026-10-22).
- Rol de Tamara: el rótulo cubre lo que dice ("yo, / **TAMARA** / lidero la negociación"), arriba de su cabeza.

### Motion de marca (21-11, aprobado)
- **Íconos y secuencias: centrados DEBAJO del subtítulo, nunca en una columna al costado de Tamara** (corrección del usuario, 2026-11-26, TA 14-11: a la derecha de la clienta "quedan desbalanceados… mejor ponerlos abajo de los subtítulos con la flecha hacia el costado para que queden más ordenados y profesionales"). El bloque arranca en mentón (con el zoom máximo del plano) + 24 + alto del renglón + ~34 px, centrado en x 540, hasta y 1440. Las secuencias van en **fila con flecha horizontal** (DEPTO → BARRIO CERRADO); los rótulos de dos ítems, lado a lado. Si el gráfico es fijo a través de un corte con punch, se toma la posición del plano con más zoom. Los títulos-golpe siguen arriba de la cabeza.
Pedido del usuario: motion como en DC, ISM, AR y REB, que acompañe la narración y no tape a Tamara ni la propiedad.
- **Arriba de la cabeza**, en el aire de pared (pelo medido con la máscara de Vision por toma, con el zoom máximo del plano; ~26 px de aire): título-golpe con barra café, cronómetro (disco lino, borde café, arco beige que se llena), píldoras **MATRICULADA** (lino + check beige) y **ACTIVA** (café + punto beige) que caen con rebote, íconos en discos lino (guardar / compartir con un avión que sale y vuelve al centro), burbuja de mensaje con puntos que pasa a café con doble check.
- **Placa lino** (fondo `MotionBg`: lino con viñeta beige y grano) para listas: tarjeta blanca con filete café, línea Light arena + golpe **SIGNIFICA** con barra café, filas check beige + ícono de línea café (birrete, edificio del colegio, hoja firmada) + Gibson Bold café 50, el bloque centrado con su ancho final dentro de x 180–900.
- **Navegador**: ventana de 720 px (barra café con tres puntos y la URL que se escribe al decirla, candado café) con capturas reales del sitio; arranca con la página entera y se acerca a lo que nombra (≥1,5×), recuadro café con pop sobre el campo de búsqueda; debajo, "podés **chequear** esto" en Light café. Los resultados con datos de terceros no se muestran.
- **Tachado** de una frase dentro del subtítulo ("~~detalle formal~~"): línea café de 12 px con contorno blanco que se dibuja apenas se dice; el renglón se queda hasta el corte.
- Subtítulos de los planos a la mesa: **debajo del mentón** (mentón medido por toma). Sobre las placas, sin subtítulo (lo dicen las filas).
- **Exteriores con cielo** (05-11): el motion va en el cielo arriba de la cabeza (300–400 px libres) y el texto Light blanco lleva el halo oscuro radial detrás para leerse sobre el cielo claro. Recursos de 05-11: mapa real de la Provincia de Buenos Aires con pin en el corredor sur del AMBA + golpe BUENOS AIRES, martillo de remate que golpea y se tacha, píldoras apiladas (TASAS / IMPUESTOS / EXPENSAS), ítems de una lista como títulos sucesivos (EXCEPCIONES → ALIMENTOS → SALDO → HIPOTECA) arriba de la cabeza o centrados sobre el B-roll, ícono de guardar en el CTA.

### Íconos y listas
- **Check**: círculo beige `#D2C3B7` con tilde blanca redondeada y sombra café; entra con pop. Para requisitos o confirmaciones.
- **Checklist**: ✅ + texto Gibson Bold blanco, alineado a la izquierda, ítems que entran uno por uno sobre B-roll suave.

### Transiciones y look
- Transición de la casa: **light leak / destello cálido** (naranja–rosado, quema a blanco) en los cambios de bloque; en el resto de los cortes, zoom-blur o whip cortos.
- Recurso de énfasis: un tramo corto de Tamara en **blanco y negro** para una frase de giro. **Corto** (corrección TA 06-10, 2026-10-20: tenía que terminar en 00:11, no estirarse hasta el giro del guion).
- Punch-ins suaves en los planos a cámara; zoom lento hacia adelante en cada B-roll.
- Look natural, cálido; no exagerar el color.

### Música y SFX
- **Música corporate para redes**, nunca infantil (corrección TA 06-10, 2026-10-20: "Happy Home" de Mixkit fue "MUY INFANTIL"). Aprobadas: *Uplifting Bass* (Mixkit 726, 06-10), *Talent in the Air* (Mixkit 473, 13-10, a −16 dB bajo la voz con hueco de EQ suave), *Motivating Mornings* (Mixkit 33, 05-10), *Digital Clouds* (Mixkit 175, 09-11: banda de la voz 10,8 dB bajo el total, a −16 dB bajo la voz con hueco de EQ suave, voz −12,3 / música −28,3 LUFS), *Infinity* (Mixkit 440, 14-11: instrumental, banda 7,7 dB bajo el total, −16 dB bajo la voz, entra en 49 s para que el CTA no caiga en el cierre del tema). *PlaceIt World 01* (Mixkit 724, 21-11: instrumental, banda 9 dB bajo el total, −16 dB bajo la voz, voz −12,5 / música −28,5 LUFS; alineado para que el tema termine con la última palabra). *Digital Clouds* repetida en 05-11 (drop del tema, 29,93 s, en el light leak del cuerpo; −17 dB bajo la voz y +2,5 dB en el hook, que cae en la parte suave del tema). No repetir el mismo tema en videos consecutivos. *Close Up* (Mixkit 1167) tiene voz cantada: no usar.
- Niveles: **todo según `edicion-reels-base`** (densidad del tema, master −11 LUFS). Las referencias viejas están en −23 LUFS: no copiar ese volumen.
- SFX discretos: whoosh en los cortes, efecto cinemático en los light leaks, pop en cada título y rótulo (~30 en 53 s en 13-10, aprobado).

### Stock / B-roll
- Primero material propio (barrios, casas, lagunas, clips del equipo). **Nunca** stock o IA para representar un barrio o propiedad real de Tamara: pedir material del desarrollador.
- Stock de apoyo conceptual sí: manos firmando, documentos, llaves, apretón de manos, reunión de asesoramiento, vida en jardín/parrilla. Personas que se lean argentinas/latinas, ambientes cálidos; nada de casas americanas.
- Para "horarios / organización": **agenda o calendario**, no rompecabezas (corrección TA 06-10: "queda raro").
- **Nada que se lea "yankee"** (corrección del usuario, 2026-11-24, TA 21-11: un graduado con toga y birrete "más al estilo yankee… desentona con la clienta ya que vende en Argentina"). Si no hay stock que se lea argentino, **placa con la paleta** (lino → beige) y motion encima.
- Billetes: verificar la moneda cuadro a cuadro (en 21-11 un clip de "dólares" eran zlotys polacos).
- No repetir stock entre videos consecutivos.

### Tamara sin grabarse (voz en off)
- Si el video necesita a Tamara y no se grabó, usar sus tomas a cámara de otros videos **en un momento en que no habla** (buscar silencios largos en el audio de cada toma, ~1–2 s al final) en cámara lenta (0,5–0,7× con interpolación), y pasar rápido al B-roll: su boca no coincide con la voz.
- En el cierre, mejor B-roll que Tamara (corrección del usuario, 2026-10-22: "lo mejor es utilizar otro B-ROLL para no mostrar a Tamara").

### Rotoscopia (ocasional)
- **Solo cuando suma**: un título-golpe **detrás de Tamara** en el gancho o el concepto clave. Máximo 1–2 por video. Sigue la regla de no tapar la cara.

## 5. Portadas
Analizadas (2026-10-22) en `{CARPETA_CLIENTE}/01 REELS/*/PORTADA/`: 05-10 "Así es una mañana VIVIENDO en CANNING", 10-09 "¿Qué PREGUNTAR sobre LA SEGURIDAD?", 08-09 "Los PAPELES se JUNTAN antes de FIRMAR", 17-08 "¿Por qué vivir de playa solo 15 DÍAS?", 12-07 "30 SEGUNDOS…".
- **Texto ARRIBA de la cabeza**, centrado, sobre el fondo; la persona debajo, dentro del cuadrado 1080×1080.
- Lockup de 2–4 líneas muy apretadas, pesos mezclados: palabras de relleno en Bold (a veces Bold Italic) blanco y **una palabra-golpe en Heavy MAYÚSCULA**.
- Golpe: o en degradé blanco→beige/plateado, o **café oscuro `#3A332E` con contorno blanco grueso** (CANNING). El usuario pidió este último para 13-10 ("el DETRÁS colocalo como acá está escrito CANNING").
- A veces el texto va en una caja café semitransparente (17-08, 12-07).
- Foto cálida; sujeto con más luz que el fondo (§4 de `portadas-reels`).
- **Si la cabeza llega muy arriba** (selfie con el pelo en y ≈ 560, no entra el texto arriba dentro del cuadrado): bajar el cuadro (09-11: 280 px) y rellenar la franja de arriba, que queda fuera del cuadrado, con el espejo del borde superior bajo el degradé café (alfa 0,82). El mentón tiene que seguir dentro del cuadrado (≤ 1500). Elegir un cuadro con boca cerrada y ojos abiertos aunque no sea el arranque del video (09-11 usó el final del CTA).
- Ejemplo aprobado: 09-11 "Le pregunté al / desarrollador de / **TORRE VENECIA**" — Gibson Bold 74 blanco + Heavy 106 café `#3A332E` con contorno blanco de 10 px, texto en y 520–750, 50 px sobre el pelo; script en `PROYECTO/portada/portada.py` del video.
- **A veces Tomi entrega su propia portada corregida** (21-11: PNG en `PORTADA/` con el nombre del video): esa es la que va en el frame 0; las opciones mías pasan a `PROYECTO/portada/anteriores/`. La suya en 21-11: "¿Tu inmobiliaria está / **HABILITADA?** / Chequealo en 30 segundos" sobre Tamara a la mesa, mismo sistema (Bold blanco + golpe café con contorno blanco).
- 14-11 (portada de Tomi, aprobada): "Vender tu depto y comprar / sin quedarte / **EN LA CALLE**" sobre Tamara sentada sonriendo (cuadro del final de la toma del hook, boca cerrada), cuadro bajado ~320 px con el fondo del hall desenfocado y café arriba. Variante del golpe: **EN LA CALLE en Heavy con degradé beige → plateado, sin contorno blanco** y sombra suave; la Bold blanca arriba en 2 líneas. Tamara recortada con bastante más luz y nitidez que el fondo. La mía (golpe café con contorno blanco) quedó en `PROYECTO/portada/anteriores/`.
- **Portada sin Tamara** (05-11, pedido del usuario): la de Tamara con anteojos de sol "no convenció" y Tomi mandó una foto de stock (mazo de juez sobre mesa de madera con libros y balanza). Mismo lockup, texto en la mitad de arriba del cuadrado (y 640–808) y el objeto abajo, dentro del cuadrado; todo lo de arriba del objeto desenfocado (7 px) bajo el degradé café (alfa 0,86 arriba → 0 en y ≈ 1020) y el objeto con +16 % de luz. Si el stock trae textos de otro idioma (lomos con caracteres orientales), que queden ilegibles. Script en `PROYECTO/portada/portada_mazo.py` del video. Con 2 líneas, la Bold apoya 10 px sobre la tinta del golpe (la tilde de la Ú), no sobre las mayúsculas.
- Ejemplo aprobado: 13-10 "El equipo / **DETRÁS** / de cada casa" — Johanna cruzando la puerta (cuadro del video con zoom 1,35), Gibson Bold 80 blanco + Gibson Heavy 156 café con contorno blanco de 11 px; las colas de "equipo" quedan 6 px sobre el contorno y "de cada casa" 8 px debajo; texto en y 520–798, a 31 px del pelo.

- **Portada con foto del tema, sin Tamara** (14-12 "Steel frame en barrio cerrado", elegida por Tomi entre 4 opciones: 2 de Tamara y 2 con fotos de Pexels): foto horizontal de una casa con estructura de steel frame en un barrio (Pexels 40252144) al alto completo y recortada en 9:16, bajada 90 px con espejo arriba; golpe **STEEL FRAME** Gibson Heavy 150 café `#3A332E` con contorno blanco de 11 px + "en barrio cerrado" Bold 80 blanca 8 px debajo, texto en y 600–780; la estructura debajo, con +12 % de luz; cielo desenfocado (6 px) bajo el degradé café. Para temas de obra o producto, ofrecer al menos 2 portadas con foto del tema además de las de Tamara. Script en `PROYECTO/portada/portada.py` del video (modos A–D).
- **Casa de stock con el lockup de Tamara** (12-12 "Vender una casa / **ALQUILADA**", aprobada): Tomi eligió la opción con foto de casa y pidió el estilo de la portada con Tamara ("combina esos dos estilos"). Casa moderna nítida abajo, cielo convertido en degradé café, Bold blanca arriba + golpe Heavy en degradé blanco → beige **sin contorno**; texto en y 575–764. El cielo se enmascara por color: un degradé o desenfoque parejo se come el techo. Script en `PROYECTO/portada/portada.py` del video.

## 6. Referencias aprobadas (REFERENCIA, no fórmula)

### A. Educativo corto — `11-10 TA Qué es la financiación directa` (22 s)
- Gancho a cámara con el renglón que se arma y título **FINANCIACIÓN DIRECTA** revelado con barra café.
- B-roll conceptual cada ~2 s con checks beige; light leak al cambiar de bloque.

### B. Educativo con objeción — `07-09 TA No querés bajar el precio. Hay` (30 s)
- Exterior en galería; título "**algo** en **parte de pago**" con barra café; tramo en blanco y negro; checklist ✅.

### C. Voz en off presentando al equipo — `13-10 TA El equipo detrás de cada casa` (53 s)
- Tamara no se grabó: voz en off (`VOZ/`) + clips de cada persona del equipo + tour de propiedad + stock conceptual.
- **Enumeración de nombres** ("Gise, Vale, Paz, Estefi, Joha y Ro"): pausa natural de **~0,3 s** entre nombres y **cada clip entra justo en su nombre** (0,6–0,9 s cada uno, con su nombre sobreimpreso); después, en la frase que describe lo que hacen, cada una **vuelve ~2 s** con nombre y rol. Correcciones del usuario: primero pidió ≥2 s por clip; estirar la voz con silencios de 1,6 s entre nombres quedó "RARÍSIMO"; la solución aprobada es la de acá.
- Rótulos de nombre/rol (sección 4), títulos "EQUIPO" y "estilo de vida", cierre con B-roll del equipo (sin Tamara).

### D. Entrevista a un desarrollador — `09-11 TA Le pregunté al desarrollador de` (54,4 s)
- Graba otra chica (no Tamara): hook en selfie frente al cartel de la desarrolladora ("Le hice tres preguntas al desarrollador de Torre Venecia", título **3 PREGUNTAS** arriba de su cabeza), tres preguntas sobre el plano abierto de la oficina con títulos numerados, respuestas reencuadradas sobre el desarrollador con renders del proyecto y stock de dinero/calculadora/firma en la financiación, CTA en selfie ("¿Querés saber qué unidades quedan? Contactanos").
- Light leak en cada bloque (hook / P1 / P2 / P3 / CTA), zoom-blur y whip en el resto; 25 SFX. Palabras clave del subtítulo en Gibson Heavy MAYÚSCULA beige (como 08-09 y 10-09).
- Voz original procesada con `voz_cadena.py` por tramo (v2; la versión con la voz de Adobe se descartó por deformar palabras). Zócalo "SERGIO MAYOR / Mayor Desarrollos". Aprobado 2026-11-02.

### E. Educativo a cámara con motion — `21-11 TA Tu inmobiliaria está habilitada` (42,3 s)
- 5 tomas a la mesa (pared geométrica + listones de madera), una por bloque; dijo una versión corta del guion (el editor eligió editar con lo grabado). Hook con título **SEÑA** sobre dólares, **FRENÁ** y cronómetro arriba de la cabeza, B-roll de dolor de cabeza; **MATRICULADO** arriba de la cabeza; "detalle formal" tachado; placa lino con checklist formación / control de un colegio / responsabilidad real; **CHEQUEÁ** sobre una lupa; píldoras MATRICULADA + ACTIVA; navegador con el padrón real de martillerosba.org.ar; CTA con íconos guardar/compartir y burbuja.
- Dice "martillerosba punto gob punto ar", pero el dominio real es **martillerosba.org.ar** (el .gob/.gov no existe): en pantalla va el real y ese tramo va sin subtítulo.
- Voz de Adobe (desfase 0) + `voz_cadena.py … mejorada`; light leaks en los 4 bloques, whip/zoom en el resto; 33 SFX. v2 con la imagen adelantada 2 cuadros por la sincronía del crudo. Aprobado 2026-11-24.

### H. Educativo a cámara con pasos y motion bajo el subtítulo — `14-11 TA Vender tu depto y comprar sin q` (42,9 s)
- 6 tomas sentada en un sillón naranja de un hall vidriado (cielo y cartel detrás), una por bloque; guion casi literal. Hook cortado bajo B-roll ("vender" | "y quedarse sin lugar donde vivir"), punch-ins en el hook, en "Primero" y en el paso 3.
- Títulos con barra café arriba de la cabeza (MÁS GRANDE, TASÁ BIEN, COORDINAMOS, COORDINACIÓN, píldoras VENTA ⇄ COMPRA) y centrados sobre el stock (SIN LUGAR, EN PARALELO, MISMO DÍA, PARTE DE PAGO). Bajo el subtítulo: DEPTO → BARRIO CERRADO con sello VENDIDO, casa con check "LA QUE QUERÉS", calendario con VENTA y COMPRA en días seguidos, burbuja que escribe → doble check en el CTA. Pastillas PRECIO DE MERCADO ✓ / EL QUE TE GUSTARÍA tachado sobre una calculadora. "No es magia, es coordinación" en blanco y negro corto.
- Stock Pexels: mujer preocupada, calculadora, visita con agente, apretón de manos, firma, llaves. Light leaks en el cuerpo, en "en algunos casos" y en el CTA; whip/zoom en el resto; 41 SFX.
- Voz: Tomi la limpió con Adobe (`VOZ/AUDIO MEJORADO.wav`, desfase 0) → `voz_cadena.py … mejorada` (−12,8 LUFS). Música *Infinity* (Mixkit 440, Arulo; instrumental, banda 7,7 dB bajo el total) desde 49 s a −16 dB bajo la voz. Imagen adelantada 2 cuadros. Portada de Tomi (ver §5). v2 aprobada 2026-11-26.

### G. Educativo exterior con motion en el cielo — `05-11 TA Qué protege la ley de vivienda` (19,7 s)
- 3 tomas en un banco de un parque (anteojos de sol, micrófono en la mano), versión corta del guion: hook / excepciones / CTA "Guardá esta información". Punch-ins en el hook (4 planos de una toma) y uno en el corte interno del cuerpo; B-roll del banco propio (firma, planos con dólares, planos de reforma).
- Motion en el cielo (ver "Motion de marca"); light leaks en "Pero hay excepciones" y en el CTA, zoom/whip en el resto; 26 SFX. Voz original con `voz_cadena.py` por toma (sin Adobe); imagen adelantada 2 cuadros (sincronía del iPhone). Portada con la foto del mazo. Aprobado 2026-11-25.

### I. Educativo a cámara con mito y motion — `14-12 TA Steel frame en barrio cerrado` (39,1 s)
- 6 tomas a la mesa con cortinas blancas, micrófono en la mano; dijo una versión propia del guion (agregó "se elimina todo uso de agua salvo en fundaciones y plateas"; se dejó). El mito del hook ("no se puede construir en seco") va en blanco y negro con punch.
- Títulos con barra café: BARRIO CERRADO bajo el mentón (pelo muy alto), SE PUEDE y DIFERENCIA arriba de la cabeza; STEEL FRAME / está permitido, PREFABRICADAS tachado, EN EL LOTE y REGLAMENTO centrados sobre el stock. Motion bajo el subtítulo: casa EN SECO ✕ → ✓, cronómetro MÁS RÁPIDO, gota tachada, píldoras FUNDACIONES / PLATEAS, tres casitas en "cada barrio", burbuja en el CTA.
- Stock Pexels de obra en seco (perfiles galvanizados, atornillador, estructura en el lote), módulos prefabricados desde un dron y un albañil con ladrillos para "tradicional".
- Voz original con `voz_cadena.py` por toma; música *Running Out of Time* (Mixkit 77) a −16 dB bajo la voz; 5 light leaks y 39 SFX; imagen adelantada 2 cuadros. Render en 2 tramos (el render completo fallaba con poco disco). Portada con foto del tema (ver §5). Aprobado 2026-12-10 ("quedó excelente").

### J. Educativo a cámara con caso real y motion — `12-12 TA Vender una casa alquilada` (43,1 s)
- 6 tomas a la mesa con cortinas blancas, micrófono en la mano; historia de Laura → Código Civil → consejo → CTA. Tamara dice su propia versión del guion y se deja.
- Títulos **bajo el mentón** (el pelo llega a y ≈ 310 y no entran arriba): NADA / el contrato sigue en blanco y negro con punch, CÓDIGO CIVIL / y Comercial. Sobre stock, centrados: VACÍA, PACTADO, PRIMERA VISITA. VACÍA necesitó 0,3 s más de B-roll para leerse; la voz no se movió.
- **Placas de paleta en lugar de stock gastado o falso** (pedido de Tomi): lino con grano y viñeta + ícono café + Light + golpe con barra. "apareció un COMPRADOR" (casa + persona) y "el inquilino SE QUEDA / hasta que finalice el contrato" (persona dentro de la casa, barra que se llena hasta el contrato). Código: `PROYECTO/Placas.tsx` del video.
- Motion bajo el subtítulo, **solo íconos en discos**: casa EN VENTA, inquilino con "?", libro del Código, casa con llave → contrato con check, llave del locador, llave ⇄ cartel de venta, burbuja en el CTA. El rótulo de un ícono no repite la palabra que ya dice el subtítulo; sobre la blusa blanca o papeles, la palabra clave en beige se pierde: usarla en muy pocas.
- Voz: Tomi la mejoró con Adobe (`VOZ/AUDIO MEJORADO.wav`, desfase 0) → `voz_cadena.py … mejorada` (−12,8 LUFS). *Uplifting Bass* (Mixkit 726) desde 9,45 s (el arranque lleno cae en el primer cambio de bloque), a −16 dB bajo la voz y +6 dB en la música del hook, que es la parte suave del tema. 5 light leaks, 48 SFX, imagen adelantada 2 cuadros. Aprobado 2026-12-11.

## 7. Ideas que pueden sumar (opcionales)
- Rotoscopia en el gancho cuando el fondo lo permita.
- Prueba social: material de firmas o entregas reales antes que stock.
- Pedir un clip de Ro para los próximos videos del equipo.

## 8. Correcciones del cliente
- 2026-10-20 — Skill creada.
- 2026-10-20 (06-10) — Música corporate, no infantil; blanco y negro corto; agenda en vez de rompecabezas; no repetir stock entre videos consecutivos.
- 2026-11-02 (09-11) — Entrevista a desarrollador: preguntas como títulos numerados, zócalo con nombre real (nunca "NOMBRE"), selfies espejadas, portada con el cuadro bajado. v2: preguntas completas, pausas largas recortadas, voz original en vez de Adobe, música −19 dB. Aprobado.
- 2026-11-24 (21-11) — Motion de marca aprobado; graduado "estilo yankee" reemplazado por placa de la paleta; voz adelantada ~70 ms en el crudo (corregido adelantando la imagen 2 cuadros); ícono de compartir centrado en su círculo (centrar por el centroide del dibujo); portada de Tomi. Aprobado.
- 2026-11-25 (05-11) — Video aprobado sin correcciones. La portada con Tamara (anteojos de sol) no convenció: va la foto del mazo que mandó Tomi, mismo texto.
- 2026-11-26 (14-11) — Motion de la columna a la derecha de Tamara movido debajo de los subtítulos (centrado, flecha horizontal). Portada de Tomi (golpe con degradé beige→plateado). Voz mejorada de Tomi. Aprobado.
- 2026-10-22 (13-10) — Fuentes: **Gibson + Amandine**, no Montserrat. Nombres en enumeración sin silencios largos. Rótulo de nombre separado de los subtítulos. Nombrar a quien no tiene clip ("JOHA Y RO"). Cierre con B-roll y no con Tamara. Portada con golpe café de contorno blanco (como CANNING).
- 2026-12-01 (carrusel 01-12), 2026-12-07 (carrusel 07-12) y 2026-12-15 (carrusel 15-12) — Carruseles aprobados sin correcciones: sistema en §9.

- 2026-12-11 (12-12) — Estructura: un clip de casa vacía flojo, `Agente Bienes Raices.mp4` ("lo hemos usado muchísimo") y una familia con realtor ("se ve bastante más falsa") se reemplazaron; ante un stock repetido o poco creíble, va una placa con la paleta de Tamara. El acabado se aprobó sin correcciones ("Excelente"); solo se cambió la voz por la mejorada.

## 9. Carruseles (4:5, 1080×1350)
Cuatro aprobados sin correcciones: **01-12 "Compraste el lote / 5 cosas antes de empezar la obra"** (8 placas), **07-12 "Construir por etapas / cómo funciona la financiación por avance de obra"** (9 placas), **15-12 "Te pasaron un presupuesto “llave en mano”"** (4 placas, el formato corto) y **17-12 "Encontraste la casa"** (4 placas: reserva / boleto / escritura, portada con una casa propia de Tamara). Se arman en HTML y se renderizan con Chrome headless; plantillas en `assets/carrusel/build_ejemplo_0712.py` (largo, con placa puente y cierre) y `build_ejemplo_1512.py` (corto, CTA en la última placa); `build_ejemplo_1712.py` es el corto con la portada sobre una propiedad propia (el original de cada pieza queda en su `PROYECTO/build.py`).

### Sistema
- **Fondo:** foto a sangre (`object-fit: cover`) + velo cálido (`rgba(232,200,170,.10)` en soft-light) + degradé café `rgba(58,40,29,…)` arriba (0,62 → 0) y abajo (0 → 0,62). Sin placas lisas.
- **Portada:** antetítulo Gibson **SemiBold** blanco MAYÚSCULA (84–100 px) + golpe Gibson **Heavy** MAYÚSCULA gigante (180–250 px, interlineado 0,86–0,9) en degradé blanco → `#F3ECE5` → beige `#D2C3B7` con sombra café; debajo, la bajada en pastilla café al 84 % (Gibson Regular 50–54 px, clave en Bold beige). Todo centrado. Si el golpe no entra en un renglón, se parte en dos antes que achicarlo ("POR / ETAPAS").
- **Placa interna:** arriba a la izquierda (x 90, y 150) un **círculo beige de 132 px** con el número en Heavy café 84 px; debajo el título en Heavy MAYÚSCULA 88–92 px (2–3 renglones, interlineado 0,96, interletrado −0,02 em) en el mismo degradé. Abajo (a 200–220 px del borde), el texto en **caja café `rgba(70,47,34,.84)`**, radio 30, márgenes de 90 px: Gibson Regular 46 px blanco con las **claves en Bold beige**.
- **Placas sin número** (introducción, antes de la lista): el círculo lleva un **ícono de línea café** (escalera, capas, tilde) en lugar del número. La etiqueta "BONUS" va en pastilla beige.
- **Listas dentro de la caja** (07-12, las etapas de obra): columna de ítems en Bold beige 48 px con un punto beige cada uno, unidos por una línea fina; filete y una línea de cierre en Regular. Si la lista **no es una secuencia** (15-12, lo que se olvida en un presupuesto: placares por dentro, iluminación, nivelación, riego, parquización, cerco), van los puntos **sin la línea** que los une, en Bold 44 px con renglones de 60 px. Siempre una columna: en dos, "Nivelación del terreno" no entra y se parte.
- **Placa puente** (07-12, "ANTES DE FIRMAR, / HACÉ 3 PREGUNTAS"): centrada, armada como la portada (antetítulo SemiBold + golpe Heavy 150 px), con velo café en toda la placa.
- **Flecha:** círculo beige de 104 px abajo a la derecha (a 70 px de los bordes) en todas menos la última.
- **Carrusel corto (15-12, 4 placas):** portada + 3 placas numeradas 1–3 con el título que trae el guion ("El precio", "Lo que se suele olvidar", "Plazos y materiales"). Si la portada tiene antetítulo largo ("TE PASARON UN PRESUPUESTO"), va en SemiBold 66 px en un renglón y el golpe en Heavy 176 px con `white-space: nowrap` en dos renglones ("“LLAVE / EN MANO”"); a 200 px se parte en tres y tapa la foto. El resto del gancho ("para tu lote. Antes de firmar, fijate bien **qué entra en ese precio y qué no…**") va en la pastilla café abajo. **Sin placa de cierre aparte:** la última placa numerada lleva el CTA dentro de la misma caja, después de un filete ("Si estás pensando en construir en el corredor, **escribime.**"), con la caja 130 px sobre el borde y sin flecha. El 17-12 repite el formato con una secuencia de trámites ("La reserva", "El boleto", "La escritura"): en la última caja, el texto del paso y el CTA ("Si estás por reservar en el corredor, **escribime y te explico cada paso.**") separados por el filete.
- **Portada con una propiedad de Tamara (17-12, pedido de Tomi):** cuando el guion habla de "la casa" en general, la portada puede ir sobre una casa propia en lugar de stock. Se usó un frame de la fachada de la pauta Pedregales (clip vertical 1080×1920 del tour, recortado desde arriba con `object-position: center 0%` para dejar el cielo libre). Antetítulo "ENCONTRASTE" SemiBold 92 px + golpe "LA CASA" Heavy 230 px + la pastilla café con el resto del gancho **debajo del golpe**, todo sobre el cielo y por encima del techo (≈ y 600): la casa entra entera. Cielo azul apenas templado (`saturate(.85) sepia(.08) brightness(1.04)`) y degradé café arriba más suave (0,62).
- **Cierre:** caras arriba, texto abajo sobre degradé café fuerte (hasta 0,9): frase o pregunta en Heavy con degradé (88–96 px) + caja café con el CTA ("Pedime asesoramiento.", "Preguntame esto antes, no después."). La pastilla beige "GUARDALO PARA CUANDO LO NECESITES" arriba solo si está en el guion.
- Sin logo. Texto tal cual el guion, voseo rioplatense; solo se ajusta la mayúscula inicial.

### Fotos
- Pexels (se busca por Chrome; las imágenes bajan de `images.pexels.com/photos/ID/pexels-photo-ID.jpeg?w=1800`). Obras de **ladrillo con hierros a la vista**, losas, hormigón: que se lean argentinas o latinoamericanas, nada de estructura de madera ni carteles "SOLD". Personas latinas, ambientes cálidos.
- La caja y el título **no tapan caras**: encuadrar con `object-position` o `transform: scale()` para que ojos, nariz y boca queden en el hueco entre el título y la caja; si hace falta, título en 3 renglones angostos y la caja 20 px más abajo.
- Marcas y textos de otro idioma en la foto (bolsas de cemento, contratos): sacarlos del cuadro o dejarlos ilegibles bajo el velo.
- No repetir fotos entre carruseles seguidos.
- Objetos con color fuera de la paleta (el llavero verde de la portada 15-12): bajarlo en el CSS de la foto con `filter: saturate(.45) sepia(.25)`.
- Fotos del 15-12: llavero en mano (29094497), mano con calculadora sobre planos (5921494), jardín con arbustos (37639780), obrero con hormigonera en obra de ladrillo (6082416). Un patio de tierra entre casas de siding (11018246) servía para "lo que se olvida", pero se lee yanqui: se descartó.
- Fotos del 17-12: firma en la inmobiliaria con la agente al lado (8962684, **espejada** con `transform: scaleX(-1)` para que la cara de la agente quede a la derecha y no bajo el título), dólares saliendo de la billetera para la seña (4968383, fondo azul bajado con `saturate(.5) sepia(.3)`), entrega de llaves (7642004, `object-position: center 8%` para que el llavero no toque el título).
- Si espejar una foto deja texto al revés legible (logos, contratos), que quede chico o bajo el velo.
- Las miniaturas para elegir bajan con curl de `images.pexels.com` solo con user-agent de navegador (sin él, 403).

### Entrega
`EXPORT/1.png … N.png` + zip con el nombre de la carpeta, `IMAGENES/` con las fotos usadas, `PROYECTO/build.py` + `vista_general.jpg`. Renderizar con `/usr/bin/python3 build.py`; Chrome toma Gibson del sistema con `local('Gibson-Heavy')` (tiene que estar activada en Adobe Fonts). Si una foto lleva `filter` en el CSS, Chrome headless puede dejar un rectángulo blanco sin pintar abajo: renderizar con `--virtual-time-budget=10000 --run-all-compositor-stages-before-draw` (ya está en `build_ejemplo_1712.py`) y revisar que no queden píxeles blancos en el borde.
