---
name: luciano-laudani-brand
description: Identidad visual para video de Luciano Laudani (LUL, "Lucho"), inmobiliario en zona sur del Gran Buenos Aires, Argentina (Adrogué, José Mármol, Almirante Brown, Canning, Monte Grande, Lomas de Zamora). Montserrat con mezcla de pesos (Light/Regular de base + ExtraBold / Black en la palabra clave) y Begum (serif de Adobe Fonts) para resaltar, subtítulos blancos de 1–4 palabras a media altura que nunca tapan la cara, palabra clave con caja roja semitransparente o en Montserrat Black índigo con borde blanco, títulos-golpe que combinan Begum en degradé plateado + Montserrat Black en degradé rojo con glow montados uno sobre otro, precios en USD en rojo y metros/distancias en azul eléctrico, B-roll y drone del barrio en los momentos importantes, whips/zoom con desenfoque de Animation Composer y light leaks como transición, SFX de swoosh + CashMoney en el precio + click/wink en palabras clave, música funk para redes o corporate, paleta noche / índigo / rojo / blanco, más la referencia de nueve piezas aprobadas (cuatro tour house de pauta, dos reels de barrio: Adrogué y José Mármol, dos reels a cámara + off: lo que más me consultan y cuando la casa te queda grande, y una pauta de casa para refaccionar con hook a cámara, off sobre el recorrido y motion de marca: pin, ruta, plano del lote, íconos de ambientes, casa en línea de plano, precio con contador y sello) la guía de portadas con caja índigo y los carruseles 4:5 (1080×1350) en Montserrat con plantilla aprobada (03-12 "Vivís ahí hace treinta años": foto con velo índigo, golpes en Black rojo, pastillas blancas/índigo, CTA "Escribime"). Se usa junto con la skill edicion-reels-base (reglas obligatorias). Usar SIEMPRE que se edite, subtitule, anime o diseñe cualquier pieza de Luciano Laudani / LUL / Lucho (reels, tour house, pauta de propiedades, videos de barrio, portadas, carruseles), o cuando el usuario diga "editá el video de Luciano", "video de LUL", "con la marca de Luciano Laudani", aunque no mencione la skill.
---

# Luciano Laudani (LUL) — Marca para video

Reglas obligatorias (márgenes, cara, audio, fin al terminar de hablar, revisión): skill **`edicion-reels-base`**, siempre. Portadas: **`portadas-reels`** + la sección 5 de esta skill. Acá va solo lo propio del cliente.

- Cliente: **Luciano "Lucho" Laudani**, inmobiliario en **zona sur del GBA** (Adrogué, José Mármol, Almirante Brown, Canning, Monte Grande). Siglas de archivos: **LUL** (las piezas viejas dicen LL).
- Vocero: él solo, a cámara frente a la propiedad o en una plaza/calle del barrio; a veces caminando hacia cámara.
- Público y lugar: familias que compran o se mudan dentro del conurbano sur. **El B-roll tiene que parecer de ahí**: casas bajas con tejas, calles arboladas y empedradas, plazas con monumento, estación y tren del **Roca**, barrios cerrados de Canning. Moneda: **USD** (`USD 199.000`, punto de miles).
- Tono: rioplatense, cercano, voseo ("tenés", "escribime", "mirá"). Respetar lo que dice en los subtítulos. Suele apartarse del guion (17-10: cerró el cuerpo con otra frase y dijo "escribinos"): subtitular lo que dice y avisar al editor. Si se equivoca de concordancia (01-11: "un alternativo interesante"), se subtitula corregido ("una alternativa") y se avisa.
- CTA habitual: **ESCRIBIME** (por WhatsApp / para coordinar una VISITA / si estás pensando en mudarte).
- Carpeta: `{CARPETA_CLIENTE}/` → `01 REELS/<NN Mes>/<DD-MM LUL Título>/` con `VIDEOS/ VOZ/ MUSICA/ PORTADA/ PROYECTO/ RECURSOS/ EXPORT/`.
- Formato de las referencias: 1080×1920, **25 o 30 fps** (respetar el del material), 36–56 s.
- **Logo: no se usa**, salvo que Luciano lo pida (el editor pasa la marca y avisa). Placa final: no.

## 1. El manual vs. los videos
El manual es una paleta (coolors) y un docx de fuentes ("Montserrat: subs y portadas; Begum: resaltar palabras"). Pasa todo, pero **encendido**: el rojo y el índigo se usan en degradé con brillo, no planos, y el índigo sube a un azul eléctrico para cifras. El `#1D1F37` casi no aparece salvo en sombras.

## 2. Tipografía — Montserrat + Begum
- `assets/fonts/montserrat/` (OFL): Light, Regular, Medium, ExtraBold, ExtraBold Italic, Black, Black Italic.
- **Begum** (Indian Type Foundry, pesos Regular/Bold + itálicas) es de **Adobe Fonts**: **cada editor la activa con su propia cuenta de Creative Cloud** (<https://fonts.adobe.com/fonts/begum>). **No se copia al repo** ni se extrae de kits web (la licencia no lo permite). Activada, queda en `~/Library/Application Support/Adobe/CoreSync/plugins/livetype/.r/` con nombre numérico: buscarla por su nombre interno para usarla en PIL/Remotion. Si el editor tiene un kit web propio de Adobe Fonts, va en su `~/.claude/elevate/config.json` → `fuentes.begum_kit`, nunca en la skill. Si no está activada, avisar al editor antes de reemplazarla por otra serif.
- **Begum en Remotion con el kit del editor** (14-10, aprobado): agregar un `<link rel="stylesheet">` con `fuentes.begum_kit` de su `config.json` y frenar el render con `delayRender` hasta que `document.fonts.load('400 80px begum')` resuelva (familia `begum`, pesos 400/700). El kit responde también a `localhost`. Comparar un cuadro con `assets/prueba-sistema.jpg` para confirmar que no cayó en una serif de reserva. Ejemplo: `references/plantilla-remotion-14-10.tsx`.
- Interletrado apretado (≈ −2 %) e interlineado ≈ 1,0 en subtítulos y 0,85 en títulos: las líneas casi se tocan y en los títulos dobles se **montan**.

| Uso | Fuente / peso |
|---|---|
| Subtítulo base | Montserrat **Light / Regular** |
| Palabra clave del subtítulo | Montserrat **ExtraBold** (a veces ExtraBold Italic), MAYÚSCULA si es la idea fuerte |
| Ambiente / dato en tour house | Montserrat **Black** MAYÚSCULA ("LIVING COMEDOR", "TOILETTE", "3 DORMITORIOS") |
| Primera línea del título-golpe | **Begum Regular**, minúscula, degradé plateado |
| Golpe del título, precio, CTA | Montserrat **Black**, degradé rojo + glow |
| Barrio / dato elegante | **Begum** (Regular o Bold) MAYÚSCULA ("CANNING CHICO", "BARRIO SAN FELIPE", "2 baños completos") |

## 3. Color
| Nombre | HEX | Uso en video |
|---|---|---|
| Rojo | `#ED2738` | Degradé vertical `#F16275` → `#ED2738` → `#D61E28` + glow rojo: precios, golpes, CTA, pin de ubicación |
| Rojo caja | `#ED2738` al ~85 % (se ve `#CE384D`) | Caja rectangular detrás de la palabra clave del subtítulo |
| Índigo | `#2D2A78` | Relleno de la palabra en Black con borde blanco; caja de portadas (~80 %) |
| Azul eléctrico | `#3A35E7` → `#5F5EC9` | Degradé de metros y distancias ("400 m", "120 m2 cubiertos") |
| Plateado | blanco → gris `#9A9A9A` | Degradé de Begum en la primera línea del título |
| Noche | `#1D1F37` | Sombras, reserva |
| Blanco | `#FFFFFF` | Subtítulos, bordes |

## 4. Sistema de texto y acabado
Ver `assets/sistema-texto.jpg` (recortes de las piezas) y `assets/prueba-sistema.jpg` (render de prueba con Begum Regular + Montserrat).
- En los proyectos de Premiere los subtítulos se generan sobre **fondo verde** (`RECURSOS/<pieza>.mp4`) y se integran con Ultra Key; si se hacen en Remotion/PIL, exportar con alfa y respetar el mismo look.
- **Subtítulos:** 1–4 palabras, máx. 2 renglones, Montserrat **~58 px** (cap ≈ 41 px), blancos con sombra suave, sin caja. Base en minúscula Light/Regular, palabra clave en ExtraBold. Centro de la frase a y ≈ 1150 (60 %); con plano cerrado baja al pecho. **Nunca sobre la cara.** Entrada corta (pop/escala).
- **Palabra clave (alternar, 1 recurso por frase):** (a) caja roja semitransparente detrás ("bajar", "y los ACCESOS"); (b) Montserrat Black MAYÚSCULA rellena índigo con borde blanco ~4 px y sombra; (c) Black en degradé rojo.
- **Título-golpe (la firma):** línea 1 en Begum Regular plateada + línea 2 en Montserrat Black roja con glow, montada sobre la primera ("hace más de / **150 años**", "tenés la Estación / **del Roca**", "patio cubierto con / **parrilla y jacuzzi**"). Título *o* subtítulo, no los dos.
- **Barrio al inicio:** pin rojo + nombre en Montserrat Black rojo ("📍Adrogué"), o Begum MAYÚSCULA roja ("EN / CANNING CHICO").
- **Precio:** Montserrat Black, degradé rojo + glow, con SFX CashMoney. **En una pauta de propiedad entra al principio:** en el hook o apenas termina (ver §8). Si la voz lo dice al final, se mueve ese audio; si el corte no queda bien, va solo el texto. **Rango de precios** (14-10): "casas entre" en Begum plateada → "**80**" en Black roja y, cuando lo dice, crece a "**80** y **150**" (la "y" en Montserrat Light blanca) → bajada "mil **dólares**". Escribirlo como un solo texto que cambia: dos spans con degradé y márgenes negativos uno al lado del otro se pisan ("88-150"). **Metros/distancias:** Black en azul eléctrico con bajada en Montserrat plateada.
- **Placa blanca:** fondo blanco plano con texto Montserrat Black negro, para un giro del guion ("Y NO SIEMPRE").
- **Pasos numerados** (17-10): círculo rojo en degradé con glow y el número en Black blanca, arriba del título-golpe del paso ("1" / saber cuánto vale / **TU CASA HOY**).
- **CTA final:** "ESCRIBIME" en Black rojo grande + bajada en ExtraBold blanca ("por Whatsapp", "para coordinar una VISITA"), al pecho.
- **Transición de la casa:** whips/slides de **Animation Composer** con desenfoque de movimiento y bordes espejados, zoom con desenfoque radial y distorsión de lente; **light leaks** (MOGRT "Generated Light Leak 1/2/9") en cambios de tema. Cada transición lleva su swoosh.
- **Ritmo:** tour house con un plano por ambiente cada 1,5–2 s; punch-ins en las palabras fuertes.
- **B-roll en los momentos importantes:** cada dato del barrio se ilustra (drone, tren, plaza, gastronomía, dólares cuando dice "el dato"). Foto-tarjeta con marco blanco para lugares que no se filmaron.
- **Música:** **funk / groove para redes** o **corporate** (Motion Array). Ver `references/biblioteca.md`. Niveles: los de la base (las piezas viejas están entre −20 y −24 LUFS; no copiar eso).

## 5. Portadas
**Normalmente la portada la entrega el editor**: usar la que pasa y solo insertarla como primer frame (base). Esta guía es para cuando haya que hacerla o retocarla. Si el editor pide opciones (01-11: "encargate de la portada, 3 títulos, 2 frames del cliente y 2 de la propiedad"), entregarlas igual, pero puede terminar haciendo la suya: en 01-11 dejó la final en `PORTADA/PORTADA OK/` y esa es la que va.
Analizadas diez (`assets/portadas.jpg`, en `01 REELS/<mes>/<pieza>/PORTADA/`) + `assets/portada-ejemplo.jpg` (06-07 José Mármol, aprobada).
- Fondo: frame de la propiedad o del barrio con **degradé índigo arriba** (`#2C3381` en el borde, se disuelve hacia el centro). Cielo limpio en exteriores.
- **Caja índigo** semitransparente (~80 %) con esquinas redondeadas detrás del lockup, pegada al borde izquierdo o derecho, encima de la cabeza de Luciano.
- Lockup: **Begum Bold** MAYÚSCULA muy apretada para dirección/barrio (blanca o en degradé rosa→rojo) + **Montserrat Black** con degradé rosa→rojo para la palabra fuerte ("ALMIRANTE BROWN", "COMERCIAL", "ADROGUÉ"). Mezcla de pesos con Montserrat Light ("Casa a **ESTRENAR**").
- Precio en caja **roja** redondeada con Montserrat Black blanca o plateada: `USD 235.000`.
- Luciano de cuerpo entero o medio cuerpo debajo del lockup, sonriendo a cámara; en tours sin él, la fachada.
- **Última aprobada (01-11, la hizo Tomi):** fachada desde la vereda con el cielo azul arriba, **sin caja índigo**. Lockup a la izquierda: "ADROGUÉ" en Begum Bold blanca → "Casa para" en Montserrat Light + "**REFACCIONAR**" en Montserrat ExtraBold Italic → precio grande "USD 85,000" en Montserrat Black Italic plateada dentro de una caja roja redondeada que ocupa casi todo el ancho. Ojo: ahí el precio va con **coma** de miles (en el video quedó con punto, como dice el encabezado de esta skill); preguntar si se unifica.

## 6. Referencias aprobadas (REFERENCIA, no fórmula)
Detalle por pieza en `references/piezas.md`. Rutas relativas a `{CARPETA_CLIENTE}/01 REELS/`.
- **A. Barrio "Vivir en Adrogué"** — `06 JUNIO/05-06 LUL Vivir en Adrogué lo que tenés` (49 s, 30 fps).
- **B. Tour house casa con jacuzzi, Adrogué** — `10 OCTUBRE/02-10 LUL PAUTA Título pendiente` (56 s, 30 fps).
- **C. Tour house Canning Chico** — `10 OCTUBRE/01-10 LUL PAUTA Título pendiente` (55 s, 25 fps).
- **D. Tour depto a estrenar USD 65.000** — `09 SEPTIEMBRE/01-09 LUL PAUTA Título pendiente` (37 s, 30 fps).
- **E. Tour casa Barrio San Felipe, Canning** — `09 SEPTIEMBRE/02-08 LUL PAUTA EL DESLINDE SN, Canning,` (44 s, 25 fps).
- **F. Barrio "José Mármol, el vecino tranquilo"** — `09 SEPTIEMBRE/06-07 LUL José Mármol el vecino tranquil` (36 s, 25 fps).
- **G. Reel a cámara + off "Lo que más me consultan"** — `10 OCTUBRE/14-10 LUL Lo que más me consultan` (26 s, 30 fps): hook en la oficina, cuerpo en off sobre stock nuevo y calles de Adrogué, CTA caminando a cámara.
- **H. Reel a cámara + off "Cuando la casa te queda grande"** — `11 NOVIEMBRE/17-10 LUL Cuando la casa te queda grande` (23 s, 30 fps): hook en la pileta, cuerpo en off con pasos numerados (círculo rojo 1 / 2), placa blanca "y no AL REVÉS" y drones nuevos de Adrogué, CTA en la terraza.
- **I. Pauta casa para refaccionar, Adrogué (USD 85.000)** — `11 NOVIEMBRE/01-11 LUL Título pendiente` (v2: 47 s, 30 fps): sin guion; hook a cámara frente a la casa, **precio a los 5 s**, cuerpo en off (las tomas del off vinieron en negro) sobre 8 tomas mudas de la casa, CTA a cámara junto al portón. **Primera pieza de LUL con motion de marca** (pedido del editor, después del OK de la estructura).

## 7. Motion de marca (aprobado en 01-11) e ideas
Va solo cuando acompaña lo que dice y sin tapar a Luciano ni la propiedad: en tomas de la casa, en el cielo o el pasto (el título puede ir sobre un ambiente vacío). Paleta de la marca: rojo en degradé con glow, índigo con borde blanco, azul eléctrico para metros, trazo blanco con sombra. Código: `references/motion-01-11.tsx`.
- **Dirección:** pin rojo que cae sobre el techo con un anillo que se expande + "estamos en" (Begum plateada) / "**LA ROSA**" (Black roja) / "al **1400**".
- **"A pocas cuadras del centro":** ícono de casa (círculo índigo) → línea punteada que se dibuja → pin rojo, en el cielo, con el título arriba.
- **Lote:** rectángulo punteado que se dibuja en el cielo (relleno noche al 62 %, esquinas rojas, cota abajo) con el contador "0 → **204 m²**" en azul eléctrico adentro. Sobre el cielo azul, el número en azul solo se lee con el relleno oscuro.
- **Ambientes del tour:** ícono de línea blanca dentro de un círculo rojo (living, cocina, comedor, dormitorio, baño, exterior) + el nombre en Black, alternando rojo e índigo con borde; el prefijo ("un", "espacios") va en Begum plateada entre el ícono y el nombre.
- **Posibilidades numeradas:** el `Paso` (círculo rojo 1–4) + título-golpe. "Ampliarla": contorno que crece con flechas a las esquinas. "Proyecto nuevo": casa dibujada en línea de plano con brillo azul y una grilla tenue.
- **Precio:** "su valor es de" + contador hasta "USD **85**.000" que golpea (escala 1,18 → 1) con CashMoney, y un riser que llega con su pico al golpe. "Se escuchan ofertas": sello índigo giratorio con el texto en anillo y un tilde rojo, con SFX `stamp.mp3`.
- **Anchos medidos** (bloque centrado en x = 540, máx. 720): MUCHO MÁS 106, REFACCIÓN 114, AMBIENTES 110, AMPLIARLA 112, A SU GUSTO 108, DEL CENTRO 102, ESCRIBINOS 108, número del precio 148. "PROYECTO NUEVO" no entra ni a 104: va "pensar en un proyecto" (Begum) / "**NUEVO**" (140).
- Ideas sin usar: mapa simple del conurbano sur con pin rojo cuando compara localidades (Adrogué vs. Mármol vs. Lomas).

## 8. Correcciones del cliente
- **2026-12-11 · 01-11 (casa para refaccionar):** Julia Scavone pidió en ClickUp "poner el valor al inicio del video. Si queda bien con el audio mejor y si no, solo texto". La pieza ya estaba aprobada con el precio a los 41 s. Se movió "su valor es de 85.000 dólares y se escuchan ofertas" a los 5 s, pegado al hook, y se sacó el conector "y un dato importante". Aprobada. Al armar la estructura de una pauta, proponer el precio al principio aunque Luciano lo haya grabado al final (los tour house B y D ya lo llevaban en el hook).

## 9. Carruseles (Instagram, 4:5)
Referencias: el **30-11** (`02 CARROUSEL/11 NOVIEMBRE/30-11 LUL CARRUSEL LUCHO`, "varias inmobiliarias", lo diseñó Tomi) y el **03-12 "Vivís ahí hace treinta años"** (`12 DICIEMBRE/03-12 LUL Vivís ahí hace CARRUSEL LAUDANI`, aprobado 03-12). Las dos tiras están en `assets/carrusel/referencias-30-11-y-03-12.jpg`. Los carruseles anteriores (07-07, 18-06, 19-07, 28-09 y 06-11) están en `iCloud Drive (archivo)/Desktop/ELEVATE/LUCIANO LAUDANI/02 CARROUSEL`, porque en el Desktop esas carpetas quedaron vacías. Plantilla: `references/carrusel-03-12.py`, que genera HTML y lo renderiza con Chrome headless (las instrucciones están en la cabecera).
- **Tipografía: SIEMPRE Montserrat** (Tomi corrigió el 03-12). El 30-11 parece Poppins a simple vista, pero va en Montserrat. Los títulos van en Black / Black Italic, las bajadas en ExtraBold y el texto de las pastillas en Regular con **negrita** en ExtraBold. Begum solo si Tomi la pide (el 06-11 la usó en el cuerpo).
- **Formato:** 1080×1350, de 4 a 7 placas. La carpeta lleva `IMAGENES/` (fotos), `PROYECTO/` (build.py, fonts y html) y `EXPORT/1.png…`. Al aprobarse, se arma el zip en la raíz con el nombre de la carpeta.
- **Fondo:** una foto realista por placa a sangre, con un **velo índigo arriba** (`rgba(45,42,120,.93)` que se disuelve hacia el 60 %) y una leve sombra noche abajo. La foto ilustra la idea de la placa: pareja mayor en su casa, mano firmando, vereda del barrio, martillo de juez, archivero con papeles.
- **Título arriba, centrado:** la frase de entrada va en **Black Italic** blanca (56–66 px, "Vivís ahí hace", "Sin escritura") o en **ExtraBold Italic MAYÚSCULA** chica (42–46 px, "EL BOLETO DE COMPRAVENTA"). El golpe va en **Black MAYÚSCULA roja `#ED2738`**, de 88 px en 2 líneas o de 112–118 px si es corto. Debajo, la bajada en ExtraBold blanca (44–50 px). Todo lleva sombra dura noche (`0 5px 0 rgba(29,31,55,.55)`) más un difuminado.
- **Interlineado de los golpes ≥ 1,0:** con 0,86 las tildes de MAYÚSCULA se pegan a la línea de arriba ("AÑOS" convirtió la I de TREINTA en "TREJNTA" y la Á de VÁLIDO hizo que la C se viera como "Ç").
- **Pastillas** (la idea que sigue, abajo, alternando por placa): blanca con texto índigo `#2D2A78` o índigo con texto blanco, de 40 px. Van pegadas a un borde y redondeadas del otro lado (radio 70), o flotantes y redondeadas de los dos lados. En las enumeraciones ("Si aparece… / Si se niega… / Y si pasaron…"), una pastilla blanca por camino, con el comienzo en **rojo ExtraBold**.
- **Portada:** el golpe más grande del carrusel (el número o la idea fuerte en rojo) y la **flecha de deslizar** (cápsula con borde blanco de 5 px y chevron) abajo a la derecha. Las demás placas no llevan flecha.
- **Cierre:** el golpe en rojo con la frase del guion y una **pastilla roja "Escribime"** en Black Italic, con la bajada del guion abajo ("y vemos con qué contás."). **Logo:** el 06-11 llevó "LAUDANI & CIA. INMOBILIARIA". `00 IMAGEN DE MARCA` solo tiene la paleta y el docx de fuentes, así que si va el logo, hay que pedirle el archivo a Tomi y no recortarlo de una placa vieja.
- **Texto:** el del guion, palabra por palabra, repartido en entrada / golpe / bajada / pastilla sin agregar datos.
- **Fotos:** Pexels (Tomi lo autorizó el 03-12). La búsqueda `/search/<término>/?orientation=portrait` desde el navegador devuelve los ids, y se bajan con `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?w=2200`. **Evitar carteles en inglés** ("Home for sale", "For rent"): en el 03-12 se cambió por una vereda arbolada con casas viejas, que parece la zona sur. Fotos usadas en el 03-12 (no repetir seguido): 6975192, 618158, 39036386, 6077447, 4792286.
