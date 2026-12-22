# Guía para añadir videos y capturas — Pixel Arcade V2

Los archivos van dentro de `public/media/` del proyecto descargado. **No hace falta editar los componentes:** la aplicación busca exactamente estos nombres y activa las imágenes/videos existentes. Convierte las capturas a WebP y los videos a MP4 (H.264).

## NFL / Ustwo

Ruta: `public/media/nfl/`

| Proyecto | Captura | Video |
|---|---|---|
| Portada NFL (ya incluida) | `primetime-center.webp` | — |
| Rank 'Em Rush | `rank-em-rush.webp` | `rank-em-rush.mp4` |
| Shake & Break | `shake-and-break.webp` | `shake-and-break.mp4` |
| Before the Snap | `before-the-snap.webp` | `before-the-snap.mp4` |

## Vibra Gaming

Ruta: `public/media/vibra/`

| Juego | Captura | Video |
|---|---|---|
| Carnaval Alegría | `carnaval-alegria.webp` | `carnaval-alegria.mp4` |
| Goleada Millonaria | `goleada-millonaria.webp` | `goleada-millonaria.mp4` |
| Sic Bo | `sic-bo.webp` | `sic-bo.mp4` |
| Copiño | `copino.webp` | `copino.mp4` |
| Blackjack | `blackjack.webp` | `blackjack.mp4` |
| Las Vegas 88 | `las-vegas-88.webp` | `las-vegas-88.mp4` |
| Condorito | `condorito.webp` | `condorito.mp4` |
| Mr. Bullet | `mr-bullet.webp` | `mr-bullet.mp4` |
| X-treme Juggler | `x-treme-juggler.webp` | `x-treme-juggler.mp4` |
| Crash Game | `crash-game.webp` | `crash-game.mp4` |

**Condorito:** no tiene demo pública, así que su material sale de las capturas oficiales de https://vibrags.com/games/condorito/. `condorito.mp4` es un tráiler de 22 s armado con esas capturas (zoom lento y transiciones), `condorito.webp` es la portada y `condorito-02.webp` … `condorito-05.webp` son la galería de su ficha (`gallery` en `src/data/portfolio.ts`). Las capturas originales están en `media-originals/condorito/`. Si consigues una grabación real del juego, reemplaza `condorito.mp4` con el mismo nombre.

## Blaze y MultiCap

Ruta: `public/media/blaze/`

| Proyecto | Captura | Video |
|---|---|---|
| Gaming Platform | `blaze-platform.webp` | `blaze-platform.mp4` |
| Interactive Games | `blaze-gameplay.webp` | `blaze-gameplay.mp4` |
| Double | `double.webp` | `double.mp4` |
| MultiCap / Raffles | `multicap.webp` | `multicap.mp4` |

**MultiCap:** incluido. `multicap.webp` es la portada (el hero recortado al auto). `multicap-02.webp` … `multicap-05.webp` son la galería de la ficha: rifas, últimos ganadores, premios instantáneos y un montaje con las 4 pantallas de mobile. `multicap.mp4` (20 s) recorre con scroll el home de desktop completo y termina en las pantallas de mobile. Las capturas originales están en `media-originals/multicap/`. Si grabas un video real navegando la plataforma, reemplaza `multicap.mp4` con el mismo nombre.

## ZÜK: Lost on Earth (proyecto personal)

Ruta: `public/media/zuk/`

Aquí las capturas van en **PNG**, no en WebP: el pixel art se ve nítido sin compresión con pérdida y así puedes usar directamente las capturas de macOS (solo renómbralas).

| Archivo | Uso | Estado |
|---|---|---|
| `zuk-gameplay.mp4` | Video principal. Si existe, reemplaza la portada y se reproduce en silencio y en bucle mientras está en pantalla. | Incluido |
| `zuk-cover.png` | Portada (pantalla de título) y póster del video | Incluida |
| `zuk-01.png` … `zuk-06.png` | Galería de capturas (al hacer clic se abren en grande) | Incluidas |
| `zuk-walk-strip.png` | Tira de 8 cuadros del ciclo de caminata de Zük (animación de la tarjeta "Character rig") | Incluida |

- Las capturas incluidas se tomaron del build jugable del Nivel 1 a 1280×720. **Para usar las tuyas, sobrescribe el archivo con el mismo nombre.**
- Los textos bajo cada captura están en `zukProject.screenshots` dentro de `src/data/portfolio.ts`. Si cambias una imagen, cambia también su texto.
- Si borras una captura, su espacio desaparece solo. Para agregar más, añade otra entrada (`zuk-07.png`, …) a esa lista.
- **Video:** graba la ventana del juego en 16:9 (en macOS, `Cmd + Shift + 5`), recórtalo a 20–40 s y expórtalo como MP4 H.264 a 720p. Como se reproduce sin sonido, no necesita audio. Procura que pese menos de ~15 MB.
- **Capturas de Retina:** si salen muy pesadas, puedes reducirlas con la herramienta que ya trae macOS: `sips -Z 1600 public/media/zuk/zuk-01.png`.
- Datos, cifras, stack y controles del proyecto: `zukProject` en `src/data/portfolio.ts`.

## Foto de perfil (About me)

`public/media/profile.webp` es la foto de la sección About: se muestra completa, sin recortar, dentro de un cuadrado con esquinas redondeadas (sin marco ni tarjeta), con el título universitario debajo. Los espacios a los lados se rellenan con la misma foto desenfocada y oscurecida. Es la foto original entera reducida a 600×800. La foto original completa está en `media-originals/profile/` de la copia anterior del portafolio (`portfolio-leidy-rodriguez-pixel-art-v2`) y no se publica. Para cambiarla, reemplaza `profile.webp` por otra imagen (cualquier proporción: se ve entera y el fondo desenfocado se actualiza solo). El texto del título está en el componente `About` de `src/App.tsx`.

## Originales pesados: `media-originals/`

Las grabaciones `.mov` y capturas originales están en `media-originals/`, en la raíz del proyecto, **fuera de `public/`**. Todo lo que hay en `public/` se publica, y GitHub rechaza archivos de más de 100 MB. Esa carpeta está en `.gitignore`, así que no se sube.

Lo que va en `public/media/` son versiones optimizadas: videos MP4 H.264 de máximo 1280×720 a 30 fps (4–21 MB cada uno) y capturas WebP de máximo 1600 px de ancho. Puedes dejar tus nuevos originales en `media-originals/` y pedir que los conviertan con el nombre correcto.

## Flujo recomendado

1. Captura el gameplay en orientación horizontal (16:9 si es posible) y corta clips representativos de 15–45 segundos.
2. Exporta capturas `.webp` (1600x900 sugerido) y video `.mp4` (H.264 a 720p/1080p, 30 fps).
3. Guarda cada archivo con el nombre exacto de la tabla, sin espacios ni tildes en el **archivo** (el título visible sí puede tener tildes).
4. Ejecuta `npm install` (una vez), luego `npm run dev` para previsualizar. Para comprobar despliegue, ejecuta `npm run build`.
5. La sección de AI Engineering y Backend ya aparece en el sitio. Revisa tus contribuciones en `src/data/portfolio.ts` antes de enviarlo a reclutadores.

**Nota:** si descargas solo el HTML de vista previa, no incluye los videos. La vista previa *dentro del ZIP*, `preview-pixel-art.html`, puede leer los medios dentro de `public/media/` cuando lo abres desde la carpeta extraída. El sitio React usa las mismas imágenes/videos una vez ejecutado con Vite.

No publiques contenido interno ni confidencial o sujeto a restricciones contractuales. Usa demos públicas o material cuyo uso tengas autorizado.
