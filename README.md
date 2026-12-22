# Leidy Rodriguez · Creative Frontend & Game Engineer

Portafolio profesional en inglés, listo para publicar como **sitio estático en Vercel**.

## Inicio rápido

Necesitas Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

## Videos y capturas

**LEE [GUIA_MEDIOS_ES.md](./GUIA_MEDIOS_ES.md).** Ahí están los nombres exactos para **NFL**, **Vibragaming** (incluido **Sic Bo**) y **Blaze**.

- Coloca cada `.webp` o `.mp4` en `public/media/nfl/`, `public/media/vibra/` o `public/media/blaze/`.
- **No hace falta editar React**: el sitio reconoce automáticamente los archivos que existan.
- Si un video todavía no existe, la tarjeta muestra una ilustración elegante y abre una ficha técnica, **sin errores ni botones rotos**.
- **Portada (hero):** el título "I BUILD THINGS YOU CAN PLAY." cae letra por letra al cargar. Detrás pasa lentamente un carrusel oscurecido de miniaturas de los juegos, en `public/landing/reel/` (560×350). La lista está en `heroReel`, dentro de `src/data/portfolio.ts`; si agregas un juego, crea su miniatura con el mismo nombre. La consola "NOW PLAYING" muestra tu historia en 7 tarjetas que avanzan cada 7 s, se pausan con el mouse encima y tienen botones por capítulo. Sus textos están en `devStory`. El código vive en `src/components/HeroStory.tsx`. Con "reducir movimiento" activado, el título y el carrusel no se animan.
- La ficha destacada de NFL sigue usando `public/media/nfl/primetime-center.webp`.
- Los enlaces originales a tus carpetas de Drive aparecen en las secciones NFL/Vibra.

## ¿Dónde edito los textos?

En **`src/data/portfolio.ts`**:

- `nflGames`: Rank 'Em Rush, Shake & Break, Before the Snap.
- `vibraGames`: los 10 juegos de Vibra (slots, mesa y quick games).
- `blazeShowcase`: Gaming Platform, Interactive Games, Double y MultiCap.
- Cada ficha (`WorkItem`) se muestra en la ventana del proyecto en este orden: empresa · `kind`, título, `short` (overview), `role`, `contributions` (3–6 aportes propios), `highlights` (chips de ingeniería) y `stack` (solo tecnologías confirmadas para ese proyecto).
- `sharedSystems`: el motor de slots compartido y la librería de quick games. Se describen una sola vez; cada juego que tiene `sharedSystem` muestra ese resumen y los otros juegos construidos sobre él.
- `categoryCompany`: nombre de la empresa por sección. `company` en una ficha lo reemplaza (por ejemplo, MultiCap).
- `links`: correo, videos originales y demos públicas.
- `zukProject`: proyecto personal ZÜK (textos, cifras, capturas, controles).
- `companyStacks`: stack de tecnologías de cada empresa (NFL, Vibra, Blaze), tomado del CV.
- `artPieces`: dibujos del collage de la tarjeta 05 "Realistic Art" (`public/media/art/art-01.webp` … `art-06.webp`, recortes 480×600 tomados de Instagram). Para cambiar uno, reemplaza el archivo con el mismo nombre y ajusta su texto `alt`.
- Las tarjetas de habilidades (Skills) y sus tags están en el componente `Expertise` de `src/App.tsx`.

Para modificar los textos de portada, resumen de perfil y secciones, edita `src/App.tsx`.

**Menú y carruseles:**

- El menú de secciones es `navSections` en `src/App.tsx`: cada entrada apunta al `id` de una sección. La sección visible queda marcada con una línea lima más gruesa. Desde 1021 px se ve como barra; con 1020 px o menos se abre como panel "SELECT LEVEL" con el botón del header.
- Los carruseles de proyectos están en `src/components/Carousel.tsx`. Solo actúan en celulares (560 px o menos). En pantallas más grandes las tarjetas siguen en la misma cuadrícula de siempre. Usan el scroll nativo con *scroll snap*, flechas y el contador `02 / 07`. Lo usan NFL, Vibra (casino y quick games), Blaze y las capturas de ZÜK.

> Los aportes de cada juego describen tu trabajo individual de ingeniería (implementación, animación, integración, backend y librerías compartidas), no el diseño completo del juego ni todo el arte. Las descripciones de los juegos de Vibra salen de sus páginas públicas en vibrags.com. Antes de agregar una tecnología a `stack`, confirma que la usaste en ese proyecto.

## Publicar en Vercel

1. Crea un repositorio **privado o público** en GitHub y sube todo el proyecto, salvo `node_modules` y `dist`.
2. En Vercel elige **Add New → Project → Import Git Repository**.
3. Framework: **Vite**. Build Command: `npm run build`. Output Directory: `dist`.
4. Pulsa **Deploy**.
5. Cada vez que agregues o cambies fotos/videos en `public/media/` y hagas `git push`, Vercel publicará la nueva versión.

No se necesita backend, base de datos, API key ni variables de entorno.

**Nota para videos grandes:** GitHub no admite archivos individuales de más de 100 MB; procura recortar y comprimir los videos de demostración antes de subirlos. Puedes mantener las grabaciones completas en Drive.

## Sobre los derechos de los materiales

Incluye únicamente imágenes y demos que tengas permiso de mostrar públicamente. No publiques código interno, entornos privados, datos de clientes, credenciales ni material sujeto a acuerdos de confidencialidad. El portafolio se centra en tus aportes individuales; las marcas y el arte de los juegos pertenecen a sus respectivos titulares.

## Stack

React 19 · Vite 7 · TypeScript 5 · CSS responsivo · video HTML5 · sin backend.

## Edición Pixel Arcade 🎮 (versión de diseño actual)

Esta versión utiliza una identidad visual **pixel art / arcade retro**:

- Menú estilo HUD con niveles, barra superior arcade y botones de píxeles.
- Pantalla de NFL enmarcada como consola, usando tu captura original.
- Tarjetas de proyectos como cartuchos, fichas interactivas tipo ventana de videojuego.
- Estadísticas y sección de habilidades como elementos de juego.
- Decoraciones pixel art propias en `public/decor/`.
- Tipografía pixel a través de Google Fonts, con alternativa tipográfica local si no hay conexión.

El diseño está en `src/pixel-theme.css` y su contenido en `src/App.tsx` / `src/data/portfolio.ts`.
Para cambiar a la estética anterior, elimina la línea `import './pixel-theme.css'` en `src/main.tsx` (aunque la portada y los títulos arcade seguirían reflejando la nueva versión).

**Vista previa autónoma:** abre `preview-pixel-art.html` sin instalar nada. Esta vista recrea la interfaz y ofrece una ventana de detalles simplificada para cada juego. Para probar la reproducción real de videos, utiliza el proyecto React.

## Pixel Arcade V2 — Diciembre 2026

Ampliado a 3 minijuegos NFL, 10 juegos Vibra y 4 fichas Blaze/MultiCap. Sección Skills ampliada con backend y AI-native/Harness Engineering. Condorito usa un tráiler y una galería armados con sus capturas oficiales, porque no tiene demo pública. Ver `GUIA_MEDIOS_ES.md` para todos los nuevos nombres de archivos.

## Diciembre 2026 — Legibilidad y proyecto ZÜK

- **Fuente pixel:** se reemplazó Pixelify Sans por **Jersey 10**, alojada en `public/fonts/` (licencia SIL OFL, `Jersey10-OFL.txt`). Con Pixelify, la B se confundía con la G ("Gefore the Snap") y el 5 con el 8 (la métrica "90s → 5s" se leía "8s"). La fuente se declara como `'Arcade Pixel'` con `size-adjust: 135%` al inicio de `src/pixel-theme.css`.
- **Escala de tamaños fluida:** los tamaños de texto usan variables con `clamp()` (`--fs-pixel-xs/sm/md/lg`, `--fs-text-sm`, `--fs-text`) definidas en `:root` de `src/pixel-theme.css`. Crecen de mobile a desktop; ningún texto pixel baja de 14 px (antes llegaba a 8–9 px en mobile). Para agrandar o reducir todo, edita esas seis variables.
- **Nueva sección "Side Quest": ZÜK: Lost on Earth** (`src/components/ZukSection.tsx`), entre Blaze y Skills, con enlace en el menú. Medios en `public/media/zuk/` (ver `GUIA_MEDIOS_ES.md`).
- `preview-pixel-art.html` (vista previa autónoma) **no** se actualizó: todavía no incluye la sección ZÜK ni la nueva fuente.
