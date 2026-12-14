---
name: "reji-bracco-brand"
description: "Identidad visual para video de Reji Bracco (REB), inmobiliaria en Montevideo, Uruguay (habla Reji o alguien de su equipo). Montserrat con mezcla de pesos (SemiBold en subtítulos, Light de bajada, Black en golpes), subtítulos karaoke con la palabra activa en verde salvia con contorno blanco, golpes en degradé mostaza→crema o en verde MAYÚSCULA con contorno blanco, destello cálido y whip como transición, drone propio de Montevideo antes que stock, motion de marca (mapa real de los barrios de Montevideo con límites del INE, panel de lista, sello giratorio, arco del sol, medidor de ruido, manzana con pines, edificio que se levanta sobre el terreno, checklist de terminaciones con íconos animados, mapa con una calle real de OSM), voseo uruguayo, más la referencia de diez piezas aprobadas (pauta de edificio en Cordón, reel a cámara con drones: 200 apartamentos en venta, reel educativo a cámara con pasos numerados: cómo se paga en pozo, reel a cámara con mapa de barrios: por qué construimos en estos barrios, reel con motion sobre B-roll: en la visita no mires solo el apartamento, reel con línea de etapas del proyecto: cuándo me mudo, reel solo con voz en off sobre renders y stock: tienen algo para mudarse ya, reel a cámara con fotos de obra: antes de firmar te muestro el terreno, reel con checklist de terminaciones sobre stock: lo que trae un apartamento de Site Charrúa, y loop sin voz de obra con el logo de Site al cierre) y portadas (2 frames para el editor, o diseñada si la encarga), y carruseles 4:5 en Montserrat (verde con grano + amarillo, foto arriba y franja verde abajo; referencia 10-12 Dos zonas con renders de Site). Se usa junto con la skill edicion-reels-base (reglas obligatorias). Usar SIEMPRE que se edite, subtitule, anime o diseñe cualquier pieza de Reji Bracco / REB (reels, pauta, portadas), o cuando el usuario diga \"editá el video de Reji\", \"video de REB\", \"con la marca de Reji Bracco\", aunque no mencione la skill."
---

# Reji Bracco (REB) — marca para video

Se aplica **junto con `edicion-reels-base`**. Las reglas de la base mandan (zonas seguras, subtítulos pegados a la cara, audio, stock sin audio, cierre). Esta skill suma lo propio de Reji. Si algo de acá contradice la base, gana la base, salvo que el usuario diga lo contrario para este cliente.

Fuentes: paleta del manual (Coolors, en la carpeta de marca del cliente) y los videos aprobados de referencia (ver sección 10).

## 1. Quién es y a quién le habla
- **Reji Bracco**, inmobiliaria / agente inmobiliario. Sigla en carpetas y archivos: **REB** (ej. `01-10 REB PAUTA ...`).
- **Mercado: Montevideo, Uruguay** (en la referencia: edificio terminado en Cordón, a pasos de Tristán Narvaja, Facultad de Psicología y Arquitectura, Biblioteca Nacional y Parque Rodó). Vende desarrollos y departamentos.
- **Público:** compradores para vivir e inversores que buscan renta ("zona con alta demanda de alquiler").
- Tono: cercano y directo. **Vocero: Reji o alguien de su equipo** (en 12-10 habla una asesora: hook y CTA a cámara, sentada en la oficina). No asumir el género del vocero: mirar el crudo.
- Carpeta: `{CARPETA_CLIENTE}/01 REELS/<NN Mes>/<DD-MM REB Título>/` con `VIDEOS/ VOZ/ MUSICA/ PORTADA/ PROYECTO/ RECURSOS/ EXPORT/`. El final va en `EXPORT/`. En `RECURSOS/` suelen venir tomas de drone propias (ver sección 8).
- Formato: 1080×1920, **30 fps**. Pautas ~40 s; reels a cámara ~20 s; **loops** (sin cara ni voz, solo música) de **15 s como máximo** (16-10).
- **Logo: no se usa en reels ni pautas** (decisión del usuario, 2026-10-16). Sin placa final. **Excepción, los loops:** cierran con el logo de **Site Desarrollo** (la marca de Reji) armado sobre blanco (16-10, aprobado 2026-10-29). Logo en `assets/logo-site-desarrollo.png` (también en `{CARPETA_CLIENTE}/00 IMAGEN DE MARCA/1.png`).

## 2. Idioma y textos en pantalla
- **Voseo uruguayo, como habla quien está a cámara** ("Acabás de encontrar", "Escribime", "te paso"). Va así en subtítulos **y también en los títulos y textos que escribimos nosotros** (decisión del usuario, 2026-10-16). No pasar a neutro.
- Términos locales tal cual: IRPF, ITP, vivienda promovida, parrillero, azotea, placard, monoambiente, **apartamento** (no "departamento"), **en pozo**.
- Cuando habla el equipo, el CTA va en plural: "**Escribinos**", "te contamos".
- **Los subtítulos y títulos siguen lo que se dice, no el guion** (en 12-10 el guion decía "Contanos qué estás buscando" y se dijo "Escribinos para saber qué necesitás": va lo dicho).
- Precios en **dólares**, escritos `USD 128.000` ("USD" adelante, punto de miles, sin `$`).
- Errores típicos de la transcripción: "Cordón" sin tilde, "Narvaja" como "Narbaja", "128.000 $" en vez de `USD 128.000`. Revisarlos.
- **Cero datos inventados:** cifras, precios o beneficios fiscales solo si los dice él o están en el guion (regla 6 de la base).

## 3. Paleta
El manual es una paleta de Coolors sin nombres; los nombres son de referencia interna.
| Nombre | HEX | Uso en video |
|---|---|---|
| **Verde salvia** | `#5D8776` | **Palabra activa del karaoke** y golpes en MAYÚSCULAS con contorno blanco ("CORDON", "NARVAJA") |
| **Mostaza** | `#CDBC31` | Arranque (izquierda) del degradé de los títulos |
| Crema | `#F2EBC7` | Final (derecha) del degradé. Medido en el video, no está en el manual |
| Blanco | `#FFFFFF` | Subtítulos, bajadas, contorno de los golpes verdes |
| Verde oscuro | `#3A5248` | Solo apoyo: cajas o tinte de placas. No para texto sobre video |
| Gris | `#969997` | No se usa |

- **Degradé de la casa:** lineal **horizontal**, mostaza a la izquierda → crema casi blanco a la derecha, aplicado al bloque de texto entero (no letra por letra), con sombra suave negra.
- Máximo **dos colores de marca a la vez** (verde + degradé) además del blanco.

## 4. Tipografía — Montserrat
El manual dice **Gibson**, pero **se usa Montserrat** (decisión del usuario, 2026-10-16). Interletrado apretado en los golpes (≈ −5 %), interlineado de los lockups ≈0,82: las líneas casi se tocan.
| Uso | Peso |
|---|---|
| Subtítulos | **SemiBold** |
| Bajada / línea de contexto ("desde", "para entrar", "por WhatsApp") | **Light** |
| Palabra o cifra destacada dentro de la bajada ("**39** departamentos", "la **primera** compra") | **Bold** |
| Golpe en degradé (precio, dato, "YA") | **Black** |
| Golpe verde en MAYÚSCULAS (barrio, palabra clave del CTA) | **Black** + contorno blanco (~9 px) |

Si Montserrat no está disponible en el editor, avisar antes de reemplazarla.

## 5. Subtítulos — estilo karaoke
- Montserrat **SemiBold blanco**, **2–4 palabras por bloque**, ~58 px (≈42 px de alto), sin caja, con sombra suave y marcada (las oficinas de Reji son blancas: sin sombra fuerte el blanco se pierde contra la pared).
- **La palabra que se está pronunciando se resalta en verde `#5D8776` con contorno blanco de ~9 px** (`-webkit-text-stroke: 9px white; paint-order: stroke fill` + sombra), sincronizada palabra por palabra. Es el sello de la marca: no se omite. El contorno se sumó en 12-10 (aprobado 2026-10-29): sin él el verde no se leía sobre la pared blanca ni sobre la camisa a rayas.
- Se respeta puntuación y mayúsculas de nombres ("Tristán Narvaja", "Parque Rodó").
- En **Vyra**: `addCaptions` / `editAllCaptionStyles` con modo **`highlight`**, `highlightColor: "#5D8776"`, texto `#FFFFFF`, fuente Montserrat SemiBold, máximo 4 palabras, sombra suave, sin fondo.
- Posición: la de la base (debajo del mentón medido con detección facial, ~y 900–990 con la vocera sentada; centrado sobre B-roll). Cuando hay título en pantalla, se oculta el subtítulo.
- **Fondos blancos** (11-10, aprobado 2026-11-03): la oficina tiene pared y pizarra blancas y la vocera usa saco blanco; con la sombra sola el texto blanco se pierde. Se suman (no son cajas):
  - **halo oscuro** detrás del subtítulo: elipse radial `rgba(0,0,0,0.42)` → 0, ~760×170 px, centrada en el renglón; lo mismo detrás del CTA (900×300, 0,5) mientras está el título;
  - sombra más marcada: `0 0 3px rgba(0,0,0,.75), 0 2px 6px rgba(0,0,0,.7), 0 3px 20px rgba(0,0,0,.65), 0 0 40px rgba(0,0,0,.45)`;
  - si el título va arriba de la cabeza sobre la pizarra, **velo verde oscuro `#3A5248`** desde arriba (0,88 → 0,8 hasta y 560, se apaga en y 840): apaga lo escrito en la pizarra y deja leer el título.

## 6. Títulos y datos en pantalla
Lockups centrados de 2–3 líneas muy apretadas, con entrada pop/escala línea por línea al ritmo de la voz.
- **Bajada + golpe en degradé** (default para precio y datos):
  - "desde" (Light blanco) / "**USD 128.000**" (Black degradé)
  - "**10 niveles**" (degradé) / "**39** departamentos" (Bold + Light blanco)
  - "**IRPF y el ITP**" (degradé) / "en la **primera** compra"
- **Golpe verde en MAYÚSCULAS con contorno blanco** para el barrio o la palabra clave:
  - "**CORDON**" / "para entrar" / "**YA**" (la última en degradé)
  - CTA: "Escribime" / "**\"NARVAJA\"**" / "por WhatsApp"
- **Stickers de lugar:** foto chica cuadrada (~240 px) del lugar que nombra (feria de Tristán Narvaja, Facultad, Biblioteca Nacional, Parque Rodó) sobre el subtítulo, cambiando con cada nombre.
- **Lockups de 12-10** (reel a cámara, 5 títulos en 18 s, aprobados):
  - Hook debajo del mentón: "Hoy tenemos" (Light) / "**200**" (Black degradé, 250 px, con destello cálido) / "**apartamentos**" (Bold).
  - Sobre stock y drone, centrados en y ≈ 930: "algunos" / "**EN POZO**" (verde) / "para quienes **prefieren**"; "y otros **ya**" / "**terminados**" (degradé); "con una **cartera**" / "**así de grande**" (degradé).
  - CTA debajo del mentón: "**ESCRIBINOS**" (verde) / "para saber qué **necesitás**".
  - Tamaños que entran en el ancho seguro (720 px): golpe verde de 10 letras ≈ 96–98 px; "EN POZO" 130 px; degradé de 10–13 letras 92–112 px. Medirlo en el render con guías.
  - Un título tiene que durar ≥ 1 s: "EN POZO" con 0,4 s no se leía; se estiró hasta el cambio de plano sumando la frase que sigue como bajada.
- **Pasos numerados** (11-10, reel educativo, aprobado 2026-11-03): círculo verde salvia con borde blanco de 6 px y el número en Montserrat Bold blanco (≈0,95 del cuerpo de la palabra) + la palabra en verde MAYÚSCULA con contorno blanco (96–110 px), en una fila centrada; la bajada en Light 48–52 con la palabra clave en Bold. Un solo golpe pesado por título (la palabra verde; el círculo no cuenta).
  - "reservás la **unidad**" / ① **ANTICIPO** (sobre la vocera señalando la pizarra) · ② **CUOTAS** / "mientras está **en obra**" (sobre la obra) · "coordinamos una" / ③ **ENTREGA** / "así lo podés **disfrutar**" (sobre el drone de las torres terminadas).
  - Hook: "Comprar **en pozo**" / "**3**" (degradé 230, destello cálido) / "momentos" (Bold); cierre de idea: "y un esquema de **cuotas**" / "**propio**" (degradé 150); CTA "**ESCRIBINOS**" / "contanos qué **apartamento**" / "te interesa".
- **Motion de marca** (08-10, aprobado 2026-11-04; plantilla `plantillas/Video-0810-barrios.tsx`):
  - **Mapa real de Montevideo** cuando nombra barrios: límites oficiales de los 62 barrios del INE (`assets/mapa-montevideo/`, UTM 21S) proyectados con `scripts/mapa_barrios.py` (escala uniforme, norte arriba; la costa sale del borde de los barrios). Todos los barrios en verde oscuro `#3A5248` con líneas crema finas sobre el río oscuro; cada barrio nombrado se enciende en verde salvia con borde blanco + destello mostaza, con su nombre (Montserrat Bold 42 blanco con sombra). Encabezado "siempre los mismos" (Light) / "**5 barrios**" (degradé 150). **Nunca un mapa dibujado a mano**: Tomi preguntó "¿es acertado con las dimensiones?" y no lo era. "Cordón Sur" no es barrio oficial: Cordón recortado al sur de Av. 18 de Julio (traza de OSM en `av18.json`, línea punteada crema). OSM no tiene Buceo ni La Blanqueada y el WFS de la Intendencia no respondía: usar el INE.
  - **Panel de lista** sobre B-roll ("LO QUE BUSCAMOS"): caja `rgba(30,45,40,0.84)` con borde crema fino, radio 34, 720 px de ancho centrada en x = 540; filas con círculo numerado verde + texto SemiBold 50 con la palabra clave en Bold crema, entrando a medida que se dicen (el alto final se reserva desde el principio para que quede centrado). Cuando retoma un ítem ("la primera…") ese ítem se resalta en mostaza y los otros bajan a 0,38.
  - **Sello giratorio** para un beneficio o régimen ("VIVIENDA PROMOVIDA"): disco verde oscuro con borde blanco, anillo de texto crema girando, ícono de casa con check mostaza, "vivienda" Light / "PROMOVIDA" Black 47; entra con slam (escala 1,7 → 1 con giro) y stamp.
- **Motion sobre B-roll** (07-11, aprobado 2026-11-05; plantilla `plantillas/Video-0711-visita.tsx`), cuando el vocero lee y hay que taparlo entero; cada pieza va sincronizada con las palabras alineadas:
  - **Arco del sol** sobre el timelapse de la ventana ("por qué ventanas entra el sol y a qué hora"): arco punteado crema de 300 px de radio con el recorrido en mostaza, sol mostaza→crema con rayos girando, píldora verde oscuro con la hora (07:00 → 18:00) que se agranda en "a qué hora", "mañana" / "tarde" en Light a los costados.
  - **Medidor de ruido** sobre el drone de la avenida ("escuchá cuánto ruido llega de la calle"): panel `rgba(30,45,40,0.80)` con borde crema y 25 barras redondeadas en degradé mostaza→crema que crecen hasta "ruido", más una barra de nivel "silencio → ruido".
  - **Manzana con pines** sobre el drone de la cuadra ("dar una vuelta a la manzana", "parada, almacén, farmacia"): panel cuadrado de 660 px con 9 cuadras (la del centro en mostaza con una casa crema), un punto verde que da la vuelta dejando el recorrido, y pines verdes con borde blanco que caen en cada palabra (colectivo, canasta, cruz) con el nombre en Black 30 MAYÚSCULA. Un solo panel (sin tracking sobre el drone): no flota cuando el drone se mueve.
- **Motion de etapas del proyecto** (11-11, aprobado 2026-11-09; plantilla `plantillas/Video-1111-etapas.tsx`), en el estilo de los motion de marca de David pero con la paleta de Reji; va sobre el B-roll, sin tapar todo el plano:
  - **Línea de etapas** en panel compacto `rgba(30,45,40,0.88)` con borde crema, 720×290 centrado en x = 540 (y 762–1052) y el subtítulo pegado abajo (y = 1130): 3 nodos con ícono dibujado (hierros de fundación, obra con grúa, edificio con tilde) y etiquetas con las palabras que dice el vocero (RECIÉN ARRANCA / OBRA AVANZADA / ENTREGA). El panel sigue por encima de los cortes del B-roll; la línea mostaza avanza y el nodo se enciende con la palabra alineada. Vuelve en "en qué etapa está" con un barrido que recorre los tres nodos, sin afirmar ninguna etapa concreta.
  - **Burbuja de chat** crema sobre el celular (640×142): puntos de escritura en "cuando nos" y la pregunta del hook en "preguntás". Solo texto dicho en el video.
  - **Calendario sin fecha** en panel verde oscuro 640×640: los casilleros se encienden hasta uno que se marca en mostaza con círculo y tilde en "entrega"; adentro, "fecha **estimada**" / "**DE ENTREGA**" (degradé 82: a 98 se partía en dos renglones) / "de ese proyecto". Sin números: el vocero no dice ninguna fecha.
  - **Tachado animado**: "no es" / "**CUÁNTO SALE**" (verde 84) con barra mostaza y borde blanco que lo tacha sobre "sale", y al toque "sino" / "**¿CUÁNDO / ME MUDO?**" (verde 108, destello). Las dos líneas del golpe entran juntas para que duren ≥ 0,8 s antes del corte.
- **Motion de reel solo con voz en off** (10-01, aprobado 2026-12-10; plantilla `plantillas/Video-1001-mudarse-ya.tsx`). Regina manda solo la voz, sin cámara: todo el reel va sobre B-roll, con un título en cada tramo y sin karaoke, porque va título o subtítulo, no los dos:
  - **La pregunta del hook como mensaje de chat**: burbuja crema de 700×196 con cola, texto Bold 58 verde muy oscuro que se escribe palabra por palabra con la voz. En "es de lo que más nos preguntan" la burbuja sube y se apilan detrás dos copias más chicas y transparentes (escala 0,74/0,86, opacidad 0,5/0,75), una por palabra. Golpe "**NOS PREGUNTAN**" en verde 92 debajo.
  - **Pastillas de proyecto**: caja `rgba(30,45,40,0.88)` con borde crema de 2 px, radio 40, pin mostaza con borde blanco, "Site" en Light blanco y el nombre en Black crema MAYÚSCULA (CHARRÚA, GARIBALDI, NARVAJA, PROPIOS). Entran con pop en la palabra, en y ≈ 1240. Cuando entra el segundo proyecto, la primera pastilla se corre hacia la izquierda.
  - **Pantalla partida de renders**: Charrúa a pantalla completa que se corre 260 px a la izquierda mientras el render de Garibaldi entra desde la derecha en la mitad derecha, con un divisor crema de 6 px. En "se entregan" baja un velo oscuro y entra "Entrega" (Light 66) / "**2028**" (degradé 250) con destello.
  - **Cápsula de dormitorios**: pastilla verde salvia con borde blanco de 4 px, íconos de cama crema con almohada mostaza que entran de a uno, el número en Black 60 crema y "dormitorio(s)" en SemiBold 40. Va debajo de la pastilla del proyecto.
  - **Encabezado fijo** "tenemos **apartamentos** / **TERMINADOS**" (degradé 104) arriba (y 355–530) durante Narvaja y Propios; las pastillas cambian abajo.
  - **Fotos chicas de la web (Narvaja, 1600 px) en tarjeta**: redondeada (radio 28) con borde crema de 3 px, sobre la misma foto desenfocada y oscurecida. La fachada de Narvaja (314×524) va en una tarjeta de 370 px de ancho, nunca a sangre.
  - **CTA sobre B-roll sin velo verde** (corrección de Tomi: "sacale el fondo verde al CTA"): solo un halo oscuro (1000×360, 0,55) detrás del texto.
- **Motion de visita al terreno** (05-12, aprobado 2026-12-11; plantilla `plantillas/Video-0512-terreno.tsx`). Acompaña lo que se dice y no tapa ni la propiedad ni a la persona:
  - **Pin + lugar** sobre el drone: pin mostaza que cae, "acá en" Light / "**MONTEVIDEO**" verde con contorno blanco.
  - **Edificio que se levanta** ("dónde va a estar parado el edificio"): sobre la foto del terreno vacío desde arriba se marca la planta en mostaza punteada y suben los pisos de a uno (caja verde oscuro, borde crema, ventanas mostaza salteadas), y ≈ 684–1305; subtítulos debajo, en y 1372.
  - **Radar de alrededores** ("qué tiene alrededor"): pin al centro, anillo mostaza, círculo blanco punteado y tres pines verdes (colectivo, almacén, árbol) que entran de a uno sobre el drone del barrio; subtítulos en y 1235.
  - **Línea de etapas arriba** ("en qué etapa está la obra"): el panel del 11-11 achicado, en y 296, sobre la parte menos importante de la foto; subtítulos justo debajo, en y 662. Los rótulos (RECIÉN ARRANCA / OBRA AVANZADA / ENTREGA) no se dicen: avisar a Tomi al entregar.
  - **El render del edificio va solo con subtítulos** (corrección de Tomi en el 23-12: la fachada no se tapa).
- **Checklist de terminaciones** (06-01, aprobado 2026-12-14 sin correcciones: "el video está perfecto"; plantilla `plantillas/Video-0601-terminaciones.tsx`, que lee `words.json` y `mapa.json` del video). Para un cuerpo leído del celular que enumera lo que trae la unidad, con un stock por ítem:
  - **Píldora fija arriba** (y 300): caja `rgba(30,45,40,0.88)` con borde crema, "lo que **YA VIENE**" (Light 30 + Black crema) y 11 puntos; el ítem actual con borde crema y cada uno se llena de mostaza con borde blanco (pop) cuando se termina de nombrar.
  - **Ficha abajo por plano**, anclada en y 1405 con degradé oscuro desde y 980 (no tapa el ambiente): ícono SVG animado crema en círculo verde salvia de 136 px con borde blanco (cocina con vapor, granito con motas, pileta con gotas, baldosas, tablas de madera, placard que se abre, lavarropas girando, split con aire, auto con rayo, baranda con sol, parrilla con humo) + insignia mostaza con tilde que se dibuja; debajo, Light / golpe / Light que entran con cada palabra (golpes alternando verde con contorno y degradé, 92–140 px).
  - Sin karaoke en el cuerpo (va título); azotea y parrillero comparten una ficha por encima del corte.
- **Mapa con una calle real** (06-01): para "a una cuadra de Constituyente", Cordón del INE en verde salvia con destello mostaza + la avenida de OSM dibujándose en mostaza (10 px) + pin mostaza en la dirección del brochure (Charrúa entre Jackson y Eduardo Acevedo) con píldora "Site **CHARRÚA**"; título arriba "está en / **CORDÓN** / a **una cuadra** de / **CONSTITUYENTE**" (degradé 92). `scripts/mapa_calles_osm.py` reutiliza `mapa_barrios.py`. Reemplazó al drone de la estructura sin queja de Tomi.
- Frecuencia: 4–5 títulos en ~40 s (hook con barrio y precio, datos del edificio, beneficio fiscal, CTA); en reels cortos a cámara, uno por idea (6 en 20 s).

## 7. Ritmo, look y acabado
- Estructura de pauta: hook a cámara (barrio + precio) → B-roll de la unidad cada ~1,5–2 s con voz en off → amenities y beneficios con stock → CTA a cámara.
- Estructura de reel a cámara (12-10): una sola toma hablando, con drone o stock **por encima de la voz** en cada idea que se pueda mostrar (ciudad, obra, edificios terminados, zonas). Las pausas largas de la toma se cortan debajo del B-roll o con un punch-in anclado a los ojos.
- Estructura de reel educativo a cámara (11-10): varias tomas; hook y cuerpo en la que tiene la pizarra con los pasos escritos (ella señala cada uno), B-roll por encima de la voz en cada paso que se puede mostrar (obra en "cuotas", torres terminadas en "entrega", la ciudad en "cada unidad") y cierre + CTA en una toma más cerrada. Elegir la toma que dice lo del guion (en 11-10 una toma decía "contanos qué **unidad**" en vez de "qué **apartamento**").
- Estructura de reel a cámara con **una toma por frase** (08-10): cada cambio de toma va debajo de un B-roll o del motion cuando se puede (tapa el salto de fondo: pared, pizarra, cuadros).
- **Velo verde oscuro desde arriba** (`#3A5248`, 0,86 → 0,78 hasta el pie del título, se apaga ~150 px más abajo) siempre que haya un título arriba de la cabeza sobre la pared blanca (hook, CTA). Con halo solo, el Light blanco no se leía (08-10).
- **Punch dentro de una toma solo en un silencio**: en 08-10 el punch con zoom-blur estaba en 5,0 s y "barrios" terminaba en 4,95 → "no termina de decir la frase porque justo se corta". El corte (y los 3 cuadros de blur antes) va después de la cola de la palabra, y el título que la acompaña se queda hasta que termina.
- Tomas en la oficina con **tinte verde** (luz de ventana + tubos): corregir antes de montar (`colorchannelmixer=rr=1.22:gg=1.07:bb=1.17,eq=gamma=0.97:saturation=1.05` en IMG_5499 del 11-10) para que empareje con las otras tomas.
- **Punch en el CTA cuando la vocera se acerca entre tomas** (11-10): si en la toma siguiente los ojos quedan mucho más arriba, el punch-in anclado a los ojos saca el recorte del cuadro. Se invierte: el tramo anterior va cerrado (1,10→1,15) y el CTA abre a 1×, con los ojos en el mismo punto. Además deja lugar debajo del mentón para el CTA dentro de y ≤ 1440.
- Transiciones: corte directo de base; **destello cálido (light leak)** al entrar el precio; **whip con motion blur** en planos de cielo o ciudad (los textos pueden entrar con desenfoque de movimiento).
- Look natural y luminoso, interiores blancos con piso de madera.
- Audio: master de la base (-11 LUFS). La referencia 01-10 está en −21,7 LUFS: **no copiar ese volumen**.
- Música de loops: ***Rising Forest*** (Mixkit 471, Demucs −44 dB en el tramo usado), 124,0 BPM medidos; tramo estable desde 47,928 s (drop) hasta ~78 s. El loop dura un número entero de compases (48 tiempos en 16-10) para que la música empalme al repetirse.
- Música aprobada: ***Motivating Mornings*** (Mixkit 33, instrumental: Demucs p90 −54 dB), 121,0 BPM medidos; el drop (12,16 s del tema) cae cuando entra el primer drone. Uplifting/corporativo liviano, ~15 dB por debajo de la voz con hueco de EQ.
- CTA de pauta: "Escribime \"PALABRA\" por WhatsApp y te paso…" con una palabra clave del proyecto. CTA de reel con el equipo: "Escribinos…" sin palabra clave.

## 8. Stock y B-roll
- Primero el material del rodaje (la unidad, el edificio, la azotea).
- **Drone propio de Montevideo**: el cliente manda tomas de drone en `RECURSOS/` (en 12-10: Rambla y el río, Parque Central / Gran Parque Central, torres, panorámicas con el parque y la ciudad). **Vienen verticales** (1920×1080 con rotación 90 → 1080×1920 al convertir): no hace falta recortar. Hacer hoja de contacto de cada toma y asignar cada una a la frase que mejor ilustra (torres en "terminados", panorámica en "cartera así de grande", barrios en "la zona"). Se convierten a 30 fps sin audio.
- Si se habla de obra / **en pozo** y el drone no muestra una obra de cerca, sirve `{STOCK}/CONSTRUCCION.mp4` (estructura de hormigón con grúa y obreros: se lee rioplatense).
- Stock que **parezca Montevideo**: vista de la ciudad desde altura, Rambla, Parque Rodó, feria de Tristán Narvaja, edificios montevideanos. Nada que se lea Buenos Aires, Miami ni Europa.
- Temático: asado en parrillero (azotea), firma de escritura, maqueta de casa con billetes (impuestos, inversión).
- **Stock de obra** (16-10): Pexels vertical 4K (`pexels.com/download/video/<id>/` baja el archivo; buscar con `?orientation=portrait`). Mixkit solo da 720p horizontal: recortado a vertical queda blando. Aprobados: columnas con hierros (34521512), losa con grúas (34764180), ladrillero (39356774), fundaciones (34199756), malla desde arriba (35631524); del banco, `PLANOS.mp4` y `CONSTRUCCION.mp4` (este es el mismo clip que Pexels 26563090: no usar los dos). Ladrillo y hormigón se leen rioplatenses; evitar obreros que se lean de otro país.
- **Stock de obra del banco** (11-10): `{STOCK}/en obra 2.mp4` (columnas con hierros y obreros, vertical 4K) y `en obra 5.mp4` (ladrillero) se leen rioplatenses; `en obra 1/3/4` son obras grandes en campo abierto, menos creíbles para Montevideo.
- **Drones del 12-10 reutilizables** (en `RECURSOS/` del 12-10): el 1 (30 s) termina en dos torres blancas terminadas → "entrega", "terminados"; el 6 (15 s) barre la ciudad hasta el río → "cada proyecto", "cartera"; el 3 es el Parque Central y el 5 la Rambla fija.
- **Uso de los drones del 12-10 hasta 08-10** (Tomi pidió no repetir B-roll): ya usados 10-51-26 (0,5 s y 21–23 s: torres), 09-57-10 (2 s: ciudad al río), 10-52-24 (5 s: Parque Central). En 08-10: 10-53-04 desde 1 s (parque y ciudad), 10-51-26 desde 1 s (barrio arbolado), 10-52-02 desde 1 s (avenida con tránsito → "conectividad"), 09-57-00 desde 1 s (edificios con el río). En 07-11: 10-52-02 de 4,5 a 6,5 s (avenida → "ruido de la calle") y 10-51-26 de 8,5 a 14,2 s (cuadra arbolada desde arriba → "la manzana"). En 11-11: 09-57-10 de 9,0 a 10,7 s (ciudad con la bahía), 10-51-26 de 14,6 a 17,5 s (avenida desde arriba), 10-53-04 de 8,2 a 11,0 s (torres con la ciudad). Llevar la cuenta acá.
- **Stock de Pexels aprobado** (08-10): llaves colgando de la puerta (7986204, "alquiler"), mano que abre la puerta con llave (7646797, "ir a vivir"), banderas de Uruguay frente a un edificio (38864209, geolocalizado en Uruguay, "vivienda promovida"). Pexels bloquea `curl` a `/download/`: sacar la URL `videos.pexels.com/video-files/…` desde el navegador (la página trae también el campo `location`: filtrar por Uruguay).
- **Stock de Pexels aprobado** (07-11): ventana con persiana y timelapse de nubes (4386106, 2560×1440 recortado a vertical, "el sol y a qué hora"), cortina volando en una ventana abierta (13554476, "abrí una ventana"). De repuesto, sin usar: puerta de balcón abierta (35836247) y cortinas finas al sol (38675645). **Calles de Montevideo en Pexels no hay** (lo etiquetado así es Buenos Aires, Los Ángeles o Skopje): para la calle, el drone del cliente.
- **Stock de Pexels aprobado** (11-11): manos sobre un plano (7646402, "en qué etapa"), fundación con hierros (34587145, Ho Chi Minh pero sin gente cerca, "recién arranca"), torre con la estructura levantada (9073743, Río de Janeiro, "obra avanzada"), celular con chat (7279035, "nos preguntás"). De repuesto, sin usar: agenda con "SEMANA" en español (13511897).
- **Bandera de Uruguay** (26-12, corrección de Tomi): sola o, en su defecto, en una ciudad; **en la playa no** (34371826, atardecer en una playa de Montevideo, descartada). Aprobada: 15483825 (bandera sola flameando, 1080p; en vertical se recorta a la izquierda para que entre el sol). 38864209 (banderas frente a un edificio) ya se usó en el 08-10. Estudiantes que no se lean de EE. UU.: 28122760 (de espaldas, empedrado) y 5552584 (dos chicos con libros en una calle arbolada).
- **Stock de Pexels aprobado** (10-01): manos escribiendo en un celular (6689314, a media velocidad para que no aparezca el teclado de emojis; "¿tienen algo para mudarse ya?"), excavadora en un pozo (34521511, Mérida, México; "en pozo"), chico armando cajas de mudanza (7463914; "mudarte ya"), manos con un celular rosa en una oficina luminosa (7392948, de 2 a 5,2 s; CTA "Escribinos"). **Descartado por Tomi**: mujer escribiendo en el celular (8045843), cambiada en la corrección.
- **Stock de Pexels aprobado** (06-01, terminaciones): cocina con muebles bajo mesada y aéreos 39774498, granito 38543620 (desde 1 s), pileta de acero 5285483, baño con porcelanato 40187011, piso de madera 38893136, placard 8455002, lavadero 38893189 (desde 3 s: arranca en la pared), split de aire 39936353 (desde 2 s), cargador de auto eléctrico 9790209, patio 36991746, azotea 32215146 (se ven cerros: pasó), parrilla 38106941. Calefón: no hay stock bueno. El brochure de Charrúa no trae interiores.
- **Renders de SITE CHARRÚA y SITE GARIBALDI** (pozo, entrega 2028): no están en sitedesarrollo.com. Están en el Drive del cliente, en las carpetas `charrua` y `GARIBALDI`: brochures `Site Charrúa.pdf` y `Site Garibaldi.pdf` (renders de 3840×2160 en la p1) y `Garibaldi nuevo frente.jpg` (3080×4000). Copias en `RECURSOS/` del 10-01. Según los brochures, Charrúa (Charrúa 1920, Cordón) se entrega en noviembre de 2028 y Garibaldi (Parque Batlle) en diciembre de 2028.
- **Fotos del cliente** (en 16-10, de Regina: la obra en excavación): siempre con zoom in/out leve, alternando el sentido de una foto a la otra.

## 9. Reglas editoriales de Reji
- No cambiar el copy ni la estructura del guion sin que lo pidan.
- Sin logo hasta nuevo aviso.

## 10. Referencias aprobadas
- `01-10 REB PAUTA Título pendiente` (39 s) — edificio en Cordón desde USD 128.000:
  - 0–5 s: Reji a cámara, "Acabás de encontrar el mejor departamento en **CORDON** para entrar **YA** desde **USD 128.000**", destello cálido en el precio.
  - 5–15 s: B-roll de la unidad con stickers de Tristán Narvaja, Facultad, Biblioteca Nacional y Parque Rodó; "zona con alta demanda de alquiler".
  - 15–24 s: "**10 niveles** / **39** departamentos", terraza o balcón, cocina, placard, doble vidrio.
  - 24–33 s: azotea con parrillero (stock de asado), terraza con vistas (whip sobre el cielo), vivienda promovida: "exonerado del **IRPF y el ITP** en la **primera** compra".
  - 33–39 s: CTA a cámara con el celular, "Escribime **\"NARVAJA\"** por WhatsApp y te paso las últimas unidades disponibles con piso, metros y precio".

- `12-10 REB Hoy tenemos 200 apartamentos` (18,4 s, aprobado 2026-10-29) — reel a cámara de una asesora del equipo, una toma, con drones del cliente. En la v2 Tomi pidió **sacar "en venta en Montevideo"**: el hook pasa directo de "200 apartamentos" a "algunos en pozo" (se fue el drone de la Rambla, que sin esa frase duraba 0,4 s).
  - 0–1,77 s: a cámara caminando hacia el celular, "Hoy tenemos **200** apartamentos", destello cálido en el 200.
  - 1,77–3,9 s: stock de obra (whip + drop de la música), "algunos **EN POZO** para quienes **prefieren**".
  - 3,9–6,1 s: a cámara, "pagarlo en cuotas mientras se va construyendo" (karaoke).
  - 6,1–7,6 s: drone de torres, "y otros **ya terminados**"; vuelve a cámara en "para quienes necesitan mudarse ya".
  - 8,8–10,1 s: panorámica de drone, "con una **cartera así de grande**"; a cámara "lo más probable es que encontremos la unidad que necesitás".
  - 12,6–14,1 s: drone del Parque Central, "y en la zona de tu preferencia".
  - 14,1–18,4 s: CTA a cámara, "**ESCRIBINOS** para saber qué **necesitás** y te contamos qué tenemos disponible", punch-in anclado a los ojos en la última frase.
  - Transiciones en cada corte (whip en los drones, zoom-blur en la vocera) con whoosh; pop/stamp/wink en los títulos. Master −11,0 LUFS / −1,4 dBTP.

- `11-10 REB Así se paga un apartamento en` (25,3 s, aprobado 2026-11-03) — reel educativo a cámara de la asesora con la pizarra "ANTICIPO / CUOTAS / ENTREGA":
  - 0–1,8 s: hook junto a la pizarra (s 1,15, ella a la izquierda), "Comprar en pozo tiene **3** momentos", velo verde arriba y destello en el 3.
  - 1,8–4,7 s: punch-in anclado a los ojos, "reservás la unidad" / ① ANTICIPO mientras señala la pizarra.
  - 4,7–9,8 s: obra (whip + drop de *Motivating Mornings*), ② CUOTAS; ladrillero en "se va construyendo".
  - 9,8–13,7 s: drone de las torres, ③ ENTREGA.
  - 13,7–17,1 s: drone de la ciudad, "Cada unidad tiene un anticipo" → "y un esquema de cuotas / **propio**".
  - 17,1–25,3 s: toma cerrada, "te lo confirmamos una vez que elijas la unidad" y CTA "**ESCRIBINOS** / contanos qué apartamento te interesa" (punch invertido, sección 7).
  - Voz: Adobe Podcast de Tomi (0 ms de desfase) + cadena modo `mejorada`; música −16/−17 dB bajo la voz; 19 SFX; master −10,9 LUFS / −1,5 dBTP.

- `16-10 REB Título pendiente` (loop de 23,25 s, aprobado 2026-10-29) — sin voz ni cara, solo música (*Rising Forest*), un corte cada 2 tiempos:
  - 0–1,9 s: folleto de Site con lapicera (IMG_5554), "de la / **IDEA**" (degradé) con destello cálido.
  - 1,9–14,5 s: planos → 6 fotos de la obra con zoom alternado ("a la / **OBRA**" en verde) intercaladas con stock de obra.
  - 14,5–16,5 s: drones del cliente (torres terminadas, barrio) con whip.
  - 16,5–20,3 s: pared de la oficina "convertimos / proyectos" → folleto IMG_5561 → "en ideas / sólidas". **No poner transiciones dentro de un mismo plano** (corrección: un zoom-blur en mitad de la pared "parece una transición al mismo plano").
  - 20,3–23,25 s: logo de Site sobre blanco armado pieza por pieza (`scripts/logo_piezas.py`): baldosas del arco de abajo hacia arriba, letras de "site" que suben, acento mostaza de la i que cae, DESARROLLO que se cierra; 640 px de ancho centrado; whip de salida que empalma con el arranque del loop.
  - **Versión corta (pedido del usuario, 2026-10-29: "15 s máximo, misma estructura")**: 28 tiempos = 13,55 s, la entregada. Folleto + IDEA (2 unidades de 2 tiempos), 4 fotos + 1 stock con OBRA en las dos primeras, 1 drone, paredA / folleto 5561 / paredB (una unidad cada uno), logo (3 unidades). **Los loops de REB van de ≤15 s**: con este tema, 28 tiempos (32 tiempos daría 15,5 s).

- `08-10 REB Por qué construimos en estos b` (36,9 s, aprobado 2026-11-04) — reel a cámara de la asesora, 6 tomas (una por frase) con drones, stock y motion:
  - 0–7,5 s: hook ("Si mirás dónde desarrollamos…" con drone del parque), "se repiten siempre / **5** / barrios" (destello) y "¿por qué siempre desarrollamos en / **LOS MISMOS?**" (verde) arriba de la cabeza con velo verde; punch en el silencio después de "barrios".
  - 7,5–12 s: mapa real con Cordón, Cordón Sur, Buceo, La Blanqueada y Parque Rodó encendiéndose (whip + drop de *Motivating Mornings*).
  - 12–15,9 s: pizarra, "nos enfocamos en / **3 cosas**" (degradé) debajo del mentón con halo.
  - 15,9–21 s: panel "LO QUE BUSCAMOS" sobre drone arbolado → avenida → llaves; se resalta el 1 en "la primera".
  - 21–23,3 s: puerta, "a quien va a ir a / **VIVIR**" (verde). 25,6–28,6 s: "y **la última** / a quien va a / **INVERTIR**" (degradé) arriba de la cabeza, sigue sobre el drone del río.
  - 30,5–34,1 s: banderas de Uruguay + sello "VIVIENDA PROMOVIDA". 34,1 s: CTA "**ESCRIBINOS** / y te contamos qué tenemos / hoy en cada **barrio**" arriba de la cabeza con velo.
  - Voz: audio mejorado de Tomi (0 ms) + cadena `mejorada`; música −16 dB bajo la voz; ~45 SFX; master −10,8 LUFS / −1,5 dBTP.

- `07-11 REB En la visita, no mires solo el` (17,0 s, aprobado 2026-11-05) — habla **Reji** (no la asesora), 3 tomas: hook en la terraza caminando hacia cámara, cuerpo leyendo del celular (tapado entero con B-roll + motion) y CTA en la oficina:
  - 0–3,7 s: hook "Cuando venís a ver nuestros apartamentos" (karaoke debajo del mentón) → "no mires **solo** el / **APARTAMENTO**" (verde 86 px, destello). De 5 tomas del hook se eligió la que decía el guion en voseo y sin anteojos ("cuando vengas", "no mire solamente" descartadas).
  - 3,7–6,6 s: timelapse de la ventana + arco del sol (whip + drop de *Motivating Mornings*).
  - 6,6–9,6 s: cortina → drone de la avenida con el medidor de ruido.
  - 9,6–15,3 s: drone de la cuadra con el panel de la manzana: vuelta + pines PARADA / ALMACÉN / FARMACIA.
  - 15,3–17,0 s: CTA "**ESCRIBINOS** / y coordinamos la **visita**" debajo del mentón, zoom-blur al entrar.
  - Subtítulos en una línea (SemiBold 54, palabras separadas 13 px: con 7 px el contorno de la palabra activa se pegaba a la anterior). Voz: audio mejorado de Tomi (0 ms) + cadena `mejorada` y −2,5 dB desde 4 kHz en el CTA (agudos +4,2 dB); música −16 dB; 13 SFX; master −10,8 LUFS / −2,0 dBTP.

- `11-11 REB Lo que te cubre después de la` (25,5 s, aprobado 2026-11-09; el nombre de la carpeta quedó de un guion equivocado: el reel es "cuándo me mudo", mandan los crudos) — habla **Reji**, 3 tomas: hook en la cocina con la cámara acercándose, cuerpo leyendo del celular (tapado entero) y CTA en la terraza:
  - 0–4,5 s: hook IMG_7240 (la más corta de 7 tomas y con movimiento propio), karaoke → "no es **CUÁNTO SALE**" tachado → "sino **¿CUÁNDO ME MUDO?**".
  - 4,5–6,2 s: drone de la ciudad (whip + drop de *Motivating Mornings*), "no hay **UNA SOLA** respuesta".
  - 6,2–13,1 s: planos → fundación → torre, con la línea de etapas por encima de los cortes.
  - 13,1–15,9 s: celular con burbuja. 15,9–18,9 s: drone de la avenida, "**lo primero**" (degradé) + etapas. 18,9–21,7 s: drone de las torres + calendario.
  - 21,7–25,5 s: CTA "**CONTANOS** / para cuándo necesitás / **mudarte**" debajo del mentón (zoom 1→1,05 anclado a los ojos) y punch a 1,12 en el silencio antes de "y te decimos cuál te sirve".
  - Voz con cadena propia (sin Adobe); música −16 dB; 34 SFX; master −10,8 LUFS / −1,5 dBTP. Tomas en HLG: pasadas a SDR con `avconvert`.

- `10-01 REB Tienen algo para mudarse ya` (16,9 s, aprobado 2026-12-10) — **solo voz de Regina** (3 notas de voz de WhatsApp: hook, cuerpo, CTA), todo sobre B-roll:
  - 0–2,77 s: manos con el celular, la pregunta escrita como burbuja de chat → "Es de lo que **más** / **NOS PREGUNTAN**" con las burbujas apiladas.
  - 2,77–4,13 s: excavadora (zoom-blur + drop de *Motivating Mornings*), "Nuestros **proyectos** / **EN POZO**".
  - 4,13–7,5 s: render de Charrúa → pantalla partida con Garibaldi, pastillas con los dos nombres, "Entrega / **2028**" con destello.
  - 7,5–8,8 s: cajas de mudanza, "Si **necesitás** / **MUDARTE YA**".
  - 8,8–13,98 s: Narvaja (interior en tarjeta → fachada chica → interior) con la pastilla y "1 dormitorio"; fachada de Propios a sangre con "2 dormitorios"; encabezado fijo "**TERMINADOS**".
  - 13,98–16,9 s: manos con celular rosa, "**ESCRIBINOS** / y te pasamos qué **unidades** / quedan **disponibles**" con halo oscuro, sin velo verde.
  - Voz: cadena propia por toma (−12,6 LUFS por tramo; el limitador trabajó 4–5 dB porque las notas de voz vienen muy comprimidas) + `lowpass=f=8000` por el true peak del ogg. Música −17 dB bajo la voz en el hook y −16 dB en el resto, con hueco de EQ; 27 SFX (whoosh/swipe en cada corte, pop/stamp/click en títulos y pastillas, check en los dormitorios, riser al 2028); master −10,7 LUFS / −1,4 dBTP.

- `05-12 REB Antes de firmar, te muestro el` (18,3 s, aprobado 2026-12-11 sin correcciones en el video) — Reji a cámara en hook y CTA, cuerpo en off sobre drones y fotos de obra:
  - 0–2,3 s: a cámara, "Si comprás / **EN POZO**" bajo el mentón → karaoke. 2,3–4,3 s: render de Garibaldi, solo subtítulos ("con ver el render").
  - 4,3–6,67 s: drone de la costa (drop de *Motivating Mornings*), pin "**MONTEVIDEO**".
  - 6,67–9,4 s: excavadora → frente del terreno, "te llevo al / **TERRENO**" con destello.
  - 9,4–14,83 s: terreno desde arriba con el edificio que se levanta → drone del barrio con el radar → foto de obra con la línea de etapas.
  - 14,83–18,3 s: CTA a cámara, "**ESCRIBINOS** / y te contamos qué **tenemos** / hoy en esa **zona**" con halo, sin velo. Se usó lo grabado, distinto del guion (OK de Tomi).
  - Las fotos de obra son del cliente: revisar los carteles. El frente se reencuadró porque se leía "Sistema Público de Vivienda".
  - Voz con cadena propia por toma (sin Adobe); música 16–17 dB bajo la voz; 33 SFX; master −10,8 LUFS / −1,4 dBTP.

- `06-01 REB Lo que trae un apartamento de` (40,6 s, aprobado 2026-12-14 sin correcciones) — Regina en selfie (saco blanco, mic de mano), 3 tomas: hook a cámara, cuerpo leído del celular (tapado entero) y CTA a cámara:
  - 0–1,43 s: hook karaoke debajo del mentón ("Esto es con lo que / ya viene"; dijo "con" y "en", distinto del guion: va lo dicho). 1,43–3,53 s: render vertical de Charrúa (p1 del brochure sin el panel verde), "cada **apartamento** en / **SITE CHARRÚA**" abajo con destello.
  - 3,53–34,4 s: checklist de terminaciones sobre 12 stocks de Pexels (whip en cada corte, drop de *Motivating Mornings* en la cocina).
  - 34,4–37,27 s: mapa de Cordón + Constituyente + pin.
  - 37,27–40,6 s: CTA con el encuadre subido (escala 1,2 anclada abajo), "**ESCRIBINOS** / y te **contamos** qué **unidades** / tenemos **disponibles**" debajo del mentón en tres líneas fijas hasta el final (con karaoke, "y te contamos" duraba 0,5 s).
  - Voz cadena propia por toma (limitador 5,5–7 dB, sin quejas); música −16/−17 dB; 45 SFX (whoosh/swipe en cortes, pop en golpes, check en cada tilde, stamp en CORDÓN y ESCRIBINOS); master −10,8 LUFS / −1,4 dBTP.

## 11. Portadas
- **Por defecto la portada la hace el editor (Tomi)**; si la encarga, se diseña (ver 16-10 abajo). Al terminar el video se le pasan **2 frames** del crudo en `PORTADA/` (1080×1920, PNG): uno **sonriendo** y uno con la **boca cerrada**, con los ojos abiertos y la cara nítida. Buscarlos en las pausas y después de la última palabra (ahí suele sonreír).
- Estilo de su portada en 12-10 (`assets/portada-1210.jpg`): velo verde salvia arriba, título de dos líneas en Montserrat ("Hoy tenemos **200** / apartamentos ***EN VENTA***") con la cifra en el degradé mostaza→crema, sobre el frame sonriendo.
- Portada diseñada (16-10, aprobada 2026-10-29, `assets/portada-1610.jpg`): foto de la obra del cliente (excavadora) con velo verde oscuro `#3A5248` arriba (0,9 → 0,62 hasta y 900, se apaga en y 1130) y degradé oscuro abajo; "De la **idea** / a la ***OBRA***" centrado en y ≈ 580–840: "De la" / "a la" en Light blanco 104 px, "idea" en Black degradé mostaza→crema 150 px, "OBRA" en Black Italic verde salvia con contorno blanco. Hecha en PIL (`PROYECTO/portada.py` del 16-10).
- Portada de Tomi en 11-10 (`assets/portada-1110.jpg`): frame sonriendo con degradé mostaza → verde salvia de arriba hacia abajo, "Así se paga un / departamento en ***POZO***" en blanco con "POZO" en Black Italic, arriba a la izquierda. Usa "departamento" aunque los textos del video digan "apartamento": es decisión de Tomi, no corregirla.
- Portada de Tomi en 08-10 (`assets/portada-0810.jpg`): frame de la pizarra (no el del arranque del video), velo verde arriba, "¿Por qué / construimos / en estos / ***BARRIOS?***" alineado a la izquierda, "BARRIOS?" en Black Italic con degradé mostaza.
- Portada diseñada en 07-11 (aprobada 2026-11-05, `assets/portada-0711.jpg`, `scripts/portada_0711.py`): Reji recortado y más luminoso en la terraza (frame del final del hook, boca cerrada; corrido 40 px hacia abajo para que el pelo entre en el cuadrado), degradés verde oscuro arriba y abajo, "En la visita, / no mires **solo** el" en Medium/Black blanco 78 + "**APARTAMENTO**" verde con contorno blanco 102 px, debajo del mentón. Sobre la camisa celeste el texto blanco no se leía: halo verde oscuro detrás del bloque (0,55). **El golpe va 42 px debajo de la línea de base de arriba**: con 10 px el contorno blanco tocaba "solo el" (corrección de Tomi: "bajalo más").
- Portada diseñada en 11-11 (aprobada 2026-11-09, `assets/portada-1111.jpg`, `scripts/portada_1111.py`): Reji sonriendo a cámara (IMG_7235 @3,4 s, plano abierto con zoom 1,9), recortado y más luminoso, "La pregunta que / **más** nos hacen" Medium 76 y "**¿CUÁNDO / ME MUDO?**" verde 122 con contorno blanco, debajo del mentón. Tomi pide **al menos 2 frames** de la persona sonriendo o con la boca cerrada: dejar los dos en `PORTADA/`. Las sonrisas de frente suelen estar en los planos abiertos y entre tomas, no en los primeros planos. En el borde del recorte hay que aplicar también los degradés (si no, queda una línea clara alrededor de los brazos).
- Portada diseñada en 10-01 (aprobada 2026-12-10, `assets/portada-1001.jpg`, `scripts/portada_1001.py`), para un reel **sin persona**, con el sistema del 16-10: interior de Site Propios (render del brochure) con velo verde oscuro arriba y degradé oscuro abajo, "¿Tienen algo para" (Light 92 blanco) / "**mudarse**" (Black 178 degradé) / "***YA?***" (Black Italic 230 verde con contorno blanco de 10 px), bloque en y 560–958, ≥140 px al borde del cuadrado. Se hicieron dos opciones (A: fachada de Propios; B: interior) y **Tomi eligió el interior**.
- Portada de Tomi en 05-12 (aprobada 2026-12-11, `assets/portada-0512.jpg`), **sobre el tema y sin el cliente**: la primera, con Reji recortado, no lo convenció y pidió "otra imagen que no tenga relación con el cliente, sino con el tema". Foto de Pexels de un terreno cercado desde arriba con dos obreros (27378843), degradé **mostaza** desde la esquina superior izquierda (cambió el verde que yo había puesto) y "Antes de firmar, / te muestro el" en blanco bold itálica + "***TERRENO***" verde salvia con contorno blanco grueso, bloque en y ≈ 550–880, arriba de los obreros. Si el reel trata un tema concreto (terreno, documento, entrega), **proponer también una portada con foto del tema**.
- Portada de Tomi en 26-12 (aprobada 2026-12-14, `assets/portada-2612.jpg`): mi versión con dos tarjetas (bandera + estudiantes) sobre verde "no está tan buena"; pidió abrirla en Canva y la rehízo sobre la copia de la 05-12 con una foto de **la Puerta de la Ciudadela con el Palacio Salvo** a sangre (Montevideo reconocible), el degradé mostaza y "Si tu hijo se viene / a estudiar a" + "**MONTEVIDEO**" verde con contorno blanco. Para temas de ciudad, proponer una foto icónica de Montevideo a sangre antes que tarjetas.
- Portada diseñada en 06-01 (aprobada 2026-12-14, `assets/portada-0601.jpg`, `scripts/portada_0601.py` opción C): **el render de la fachada de Charrúa a sangre**, degradé mostaza desde la esquina superior izquierda y "Lo que trae un / apartamento de" (Bold Italic 82 blanco) + "**SITE CHARRÚA**" (Black Italic 108 verde con contorno blanco de 12 px), bloque en y 560–822. Primero se entregó una pantalla partida fachada | cocina (para cumplir "2 imágenes del tema"); Tomi pidió probar solo el edificio y se quedó con esa. Cuando el reel habla de un proyecto de Site, **el render del edificio entero a sangre** funciona mejor que combinarlo con stock.
- **Portada editable en Canva**: Tomi la retoca ahí. Copiar con `copy-design` una anterior (05-12 `DAHdb-wt0Ds`; 23-12 `DAHdXPzFd_4`), cambiar la foto con `update_fill` y los textos con `find_and_replace_text` (conserva fuente, degradé y sombra). El interlineado de 0,72 hace que se toquen las letras ("firmar" se leía "firmqr"): usar 0,9 y mirar el título ampliado. El bloque va de y 520 para abajo. El conector no pone contorno. **No insertarla en el video hasta que Tomi avise** que dejó la suya en `PORTADA/`; tomar la de fecha más nueva.
- Cuando la deja, se inserta como **frame 0** con `portada_primer_frame.sh` de la skill `portadas-reels` (30 fps), sin cambiar la cantidad de cuadros.

## 12. Carruseles (4:5)
Carpeta: `{CARPETA_CLIENTE}/02 CARROUSEL/<NN Mes>/<DD:MM REJ CARRUSEL Título>/` con `1.png … N.png`, el zip y el script en `PROYECTO/`. Se puede armar en PIL (como 10-12) o en Canva.
- **Formato:** 1080×1350, de 4 a 6 placas. Sin logo.
- **Fuente: Montserrat** (decisión de Tomi, 2026-12-10). El 17-12 "NUEVO" usó otra fuente geométrica parecida a Gibson: no seguirla. Golpe en **ExtraBold** (74–84) o **Black** (≈100, nombres de zona en MAYÚSCULA); cuerpo en **Medium 50** con los lugares en **Bold** blanco. Margen lateral de 84 px e interlineado de ≈1,1–1,3.
- **Colores:** fondo verde oscuro con grano (`#2B4A3E`, en las placas medidas entre `#283B30` y `#2C4C41`). Texto blanco y la frase clave en **amarillo `#E2C93A`**, no en el verde salvia del video. Placa de contraste opcional en crema `#FAF5F1` con texto verde (las plantas del 18-12).
- **Composición:** foto a sangre **arriba** (≈860–900 px de alto) que se funde con el verde, y la **franja verde con el texto abajo**. **La placa del CTA también va así:** la primera versión del 10-12 tenía el texto arriba y la foto abajo, y Tomi la corrigió ("poné la franja verde abajo, como lo venimos trabajando"). La portada puede ser texto arriba con tarjetas de foto redondeadas (radio 26, sombra suave) cuando compara dos cosas.
- **Paginador:** `0N/0T` en SemiBold 28 blanco abajo a la derecha. En la placa 1 lleva una flecha → mostaza.
- **Imágenes:** primero los renders de los proyectos de Site; stock solo para lo que los renders no muestran.
  - **SITE PROPIOS** (Blvr. Batlle y Ordóñez 2516, se presenta como **Parque Batlle**): está en `00 IMAGEN DE MARCA/brochure.pdf`. Sacar los renders con PyMuPDF por xref: fachada 7 (1281×1937), interiores 53 y 61 (2250×1322), SUM con parrillero 97 (2597×1298), pasillo/cocina 154.
  - **SITE NARVAJA** (Cordón): en alta solo hay interiores, en `sitedesarrollo.com/site-narvaja-uruguay` (Squarespace, `?format=2500w`, 1600 px). La fachada solo está en el brochure, p19, a 314×524 px: usarla chica, nunca a sangre.
  - **Otros renders:** SITE CENTENARIO, ITALIA y PAULLIER están en `sitedesarrollo.com/obrasyproyectos`.
- **Copy:** el guion tal cual, en voseo. Los nombres de zona usados como rótulo van sin el punto del guion.
- **Referencia: `10:12 REJ CARRUSEL Dos zonas`** (aprobado 2026-12-10; `assets/carrusel-1012.jpg`, `scripts/carrusel_1012.py`):
  - 01: "**Dos zonas** / donde estamos / construyendo hoy." (ExtraBold 84, "Dos zonas" en amarillo) + "¿Cuál te queda mejor?" (Medium 54), con dos tarjetas de 441×640: fachada de Narvaja y fachada de Propios.
  - 02: interior de Narvaja + "**CORDÓN**" + "Cerca de **Parque Rodó, 18 de Julio** y las **facultades**."
  - 03: interior de Propios + "**PARQUE BATLLE**" + "Sobre **8 de Octubre**, a minutos de **Tres Cruces**, el **Hospital Militar** y las **facultades**." Las dos zonas van con el mismo cuerpo de título, el que entra con PARQUE BATLLE en 912 px.
  - 04: SUM de Propios arriba y franja verde con "**Contanos en comentarios** cuál elegirías y por qué." (ExtraBold 80).
- **Referencia: `10:12 REJ CARRUSEL De alquilar a propio`** (aprobado 2026-12-10; `assets/carrusel-1012b.jpg`, `scripts/carrusel_1012b.py`), un caso con pasos:
  - 01: interior de Narvaja (el 03 de la web) + "De alquilar a **pagar su propio apartamento,**" (ExtraBold 76, la segunda parte en amarillo) + "y hoy te contamos cómo." (Medium 52).
  - 02, **caso con filas ANTES / HOY**: foto de obra arriba más baja (640 px; Pexels 5505119, grúas sobre un edificio de ladrillo y hormigón). Antetítulo "Lucía · caso típico" en SemiBold 34 amarillo y "Ese fue el cambio de Lucía." en ExtraBold 66. Las etiquetas van en Black 34 en una columna de 170 px: ANTES en blanco al 60 % y HOY en amarillo. Las separa una línea crema fina y el texto va en Medium 48, con "**en cuotas**" en amarillo. Si la persona del caso no tiene foto, se ilustra lo que dice (la obra).
  - 03, **placa de solo texto con pasos**: "**LA CLAVE**" en Black 112 amarillo con una raya amarilla debajo, y los puntos "01" / "02" en ExtraBold 90 amarillo con el texto en Medium 54 (lo clave en Bold y "en cuotas" / "contra entrega" en amarillo), con el bloque centrado en la placa.
  - 04: interior de Propios (xref 61) + "¿Querés saber cómo / quedaría tu plan de pago?" (ExtraBold 68, cortado a mano para que no quede "pago?" solo) + "**Escribinos.**" en ExtraBold 84 amarillo.
  - **Placas 1 y 4:** no repetir el mismo render; se alternan Narvaja y Propios.

## 13. Al cerrar cada video
Seguir la regla 11 de la base: las correcciones que sean gusto de Reji se agregan acá (con fecha y video de origen); las que valen para todos van al coordinador.