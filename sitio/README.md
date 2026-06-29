# Café del Jardín — sitio (Astro)

Rediseño del sitio de Café del Jardín. Astro + GSAP + Lenis. Misma identidad (verde botella + dorado + crema, casona 1923), mejor ejecución: CTAs sólidos, alto contraste, copy destilado, performance y la animación "La casona a través del tiempo".

## Correr local
```bash
cd sitio
npm install
# 1) bajar las imágenes reales del café a public/assets/img:
cd public/assets/img && bash descargar-imagenes.sh && cd -
# 2) levantar el dev server:
npm run dev          # http://localhost:4321
npm run build        # genera dist/ (estático)
npm run preview      # previsualiza el build
```

## Estructura
```
src/
├─ i18n/content.ts       ← TODO el texto, bilingüe (es/en). Editar acá. dict()/loc()
├─ data/site.ts          ← datos no traducibles (dirección, tel, imágenes, timeline)
├─ styles/tokens.css     ← design tokens (color, tipografía, easing)
├─ styles/global.css     ← sistema de estilos por sección
├─ scripts/anim.js       ← nav, menú móvil, WhatsApp, reveals (vanilla)
├─ layouts/Base.astro    ← <head>, fuentes, SEO, JSON-LD, Nav + Footer + slot
├─ pages/                ← index, la-casa, carta, blog  (+ en/ con las mismas)
└─ components/
   ├─ Nav, LangToggle, Hero, Banda, Casona, Destacados, Meriendas,
   │  Novedades, Cafe, Galeria, Eventos, Historia, Opiniones, Visitanos,
   │  Footer, PageHero, CasonaTimeline(pausado)
   └─ pages/  ← HomeBody, LaCasaBody, CartaBody, BlogBody
public/assets/img/       ← fotos reales (las baja el script)
```

## Idiomas (ES/EN)
i18n nativo de Astro: ES en la raíz (`/`, `/carta`…), EN bajo `/en/` (`/en`, `/en/carta`…).
El toggle del nav (`LangToggle`) mantiene la página al cambiar de idioma. Todo el texto
sale de `src/i18n/content.ts` (`dict(Astro.currentLocale)`); para editar/agregar copy, ese es el archivo.

## Páginas
- `/` — home (vidriera: hero, casona, ruleta+brunch, meriendas, café, galería, opiniones, visitanos)
- `/la-casa` — historia (Flor y Luis, 1923) + valores + **eventos**
- `/carta` — meriendas + novedades de barra + café de especialidad + ruleta/brunch
- `/blog` — bitácora (placeholder, a conectar)

## La animación "La casona a través del tiempo" — enfoque B (secuencia estilo Apple)
`components/CasonaTimeline.astro` ya implementa la **secuencia scrubbeada** (canvas + GSAP ScrollTrigger + Lenis, sección pineada) con la **línea de tiempo real** (1923 → 2022 → 2024 → hoy). Hoy pinta un frame **procedural** placeholder.
- **Producción:** clip cinematográfico de la casona (Dreamina/Seedance) → frames (ffmpeg) → `drawImage`. Pasos en `../contenido/animacion-secuencia-NOTAS.md`.
- Referencia visual del mecanismo: `../prototipos-animacion/casona-secuencia.html`.

## Pendiente
- Bajar imágenes (script) y, si hay, fotos de mayor resolución del café.
- Generar las ilustraciones de la timeline.
- Coordenadas exactas (`site.ts → geo`) para el JSON-LD/mapa.
- Decidir ES/EN (el sitio actual tiene toggle).
- Optimización: mover fotos a `src/assets` y usar `<Image>` de `astro:assets` para webp/responsive automático.

## Deploy
Build estático → Netlify o GitHub Pages. Dominio: cafedeljardin.net.
Para GitHub Pages, configurar `site` y `base` en `astro.config.mjs` según el repo.
