# Café del Jardín — Plan de rediseño web

> Cafetería de especialidad y pastelería 100% casera en una casona de 1923, Pocitos.
> "Nuestro jardín es interior: un oasis de calma en plena ciudad."

El sitio actual tiene **alma** (relato, voz, historia) pero la **ejecución floja**: CTAs invisibles, contraste bajo, muy denso/pesado. La meta no es reinventar la identidad —ya la tiene— sino **ejecutarla a la altura de la historia del lugar**.

---

## 0. Objetivo y alcance

**Objetivo de negocio:** que el sitio convierta (reservas + consultas por WhatsApp) y comunique la identidad mejor que cualquier cafetería de Montevideo.

**Métricas:** clics a "Reservar" (WhatsApp), tiempo en la sección "La casona", scroll-depth de la timeline, posición en Google para "café de especialidad Pocitos".

**Público:** vecinos de Pocitos, foodies, gente buscando un plan tranquilo/merienda, turistas. 40+ que valoran lo casero y lo con historia.

**No-objetivos (por ahora):** e-commerce, sistema de reservas con calendario propio, blog completo migrado. Reservas y pedidos van por WhatsApp.

---

## 1. Diagnóstico del sitio actual

| Fortaleza | Debilidad | Qué hacemos |
| --- | --- | --- |
| Relato y voz potentes ("venís a volver", "te recibimos por nombre") | CTAs del hero invisibles (ghost sobre foto) | CTAs sólidos, alto contraste, jerarquía clara |
| Identidad cromática (verde botella + dorado + crema) | Contraste pobre: serif clara sobre fotos cálidas | Overlays con gradiente, texto sobre fondos crema, no sobre foto |
| Prueba social (El País, reseñas Google) | Demasiado contenido / scroll infinito, se hace pesado | Copy destilado, menos secciones, más aire |
| Historia real (casona 1923, Flor y Luis) | Probable performance baja (fotos full-screen, carrusel) | Imágenes responsive/webp, lazy, LCP cuidado |
| — | Nav de 7 ítems | Nav de 5 + 1 CTA |

---

## 2. Estrategia de contenido (arquitectura de información)

Orden narrativo: **enganche → identidad → producto → ritual → prueba → acción.**

1. **Hero** — "No venís a tomar café, venís a volver." CTA sólido Reservar + Ver carta. Badges El País / Google.
2. **Banda "jardín interior"** — la frase ancla, respiro visual.
3. **La casona** — historia + Flor y Luis + cita El País. → **aquí vive la animación de la timeline**.
4. **Meriendas** — destacado Merienda 1923 ($1.450) + carta. CTA reservar.
5. **El café de especialidad** — el ritual, +80 puntos, trazabilidad (3 puntos, no muro de texto).
6. **Galería** — el lugar (mosaico).
7. **Opiniones** — reseñas + El País.
8. **Visitanos / Reservas** — dirección, horarios, mapa, brunch sábado, lógica de reserva. CTA WhatsApp.
9. **Footer.**

Datos reales: Alejandro Chucarro 1152, Pocitos · +598 91 476 004 · cafedeljardin.uy@gmail.com · Dom–Vie 16–22, Sáb 9–22 · brunch buffet los sábados.

---

## 3. Diseño (design system)

**Principio (Emil / design-engineering):** la calidad está en los detalles invisibles que suman. Solo animar `transform`/`opacity`, easing custom, nada de `scale(0)`, feedback de `:active`, `prefers-reduced-motion`.

**Tokens** (en `src/styles/tokens.css`):

- Color: `--green:#1C3A2A` (botella), `--green-d:#142A1E`, `--gold:#C2A24E`, `--gold-d:#A6862F`, `--cream:#F5EFE0`, `--cream-2:#ECE3CD`, `--paper:#FCFAF1`, `--ink:#23291E`.
- Tipografía: display **Cormorant Garamond** (heritage, elegante), texto/UI **Inter** (legible — arregla "incómoda de leer"). Labels en Inter, mayúsculas, tracking ancho.
- Escala tipográfica fluida con `clamp()`. Espaciado base 8px. Radio 2–3px (sobrio).
- Easing: `--ease-out: cubic-bezier(.23,1,.32,1)`, `--ease-io: cubic-bezier(.77,0,.175,1)`.

**Componentes base:** Button (primario sólido dorado / outline), Badge, SectionHead, Card (etiqueta/ticket), Quote, Frame (foto enmarcada).

---

## 4. Arquitectura técnica

**Stack:** **Astro** (islas, cero JS por defecto, SEO, rápido) + **GSAP** (ScrollTrigger) + **Lenis** (scroll suave) para la animación. Imágenes con `astro:assets` (`<Image>` → webp + responsive). Deploy estático.

```
sitio/
├─ package.json · astro.config.mjs · tsconfig.json · README.md
├─ public/assets/
│  ├─ img/        ← fotos reales (ver NOTAS-fotos.md)
│  └─ fonts/      ← (opcional: self-host de fuentes)
└─ src/
   ├─ data/site.ts            ← contenido (textos, carta, sucursal, reseñas)
   ├─ styles/tokens.css · global.css
   ├─ scripts/anim.js         ← init Lenis + GSAP/ScrollTrigger
   ├─ layouts/Base.astro      ← <head>, fuentes, SEO, JSON-LD
   ├─ pages/index.astro
   └─ components/
      Nav · Hero · Banda · Casona · CasonaTimeline · Meriendas ·
      Cafe · Galeria · Opiniones · Visitanos · Footer · Button
```

**Por qué Astro y no single-file:** contenido en `data/`, componentes reutilizables, imágenes optimizadas automáticamente, JS solo donde hace falta (la timeline). Mantenible y deployable de verdad.

---

## 5. La pieza estrella — "La casona a través del tiempo"

Animación scroll dentro de la sección **La casona**. Dos enfoques a prototipar y comparar:

- **A — Capas parallax por épocas:** escena ilustrada en capas (cielo, fachada, árboles, gente, autos) que mutan por década (1923 → mediados de siglo → hoy) con scroll-scrub. Editable, liviano, cinematográfico.
- **B — Secuencia estilo Apple:** ~40–60 frames ilustrados, dibujados sobre `<canvas>`, scrubbeados con el scroll, sección "pineada". Efecto más "wow", más peso y más assets.

**Assets:** como no hay fotos de archivo de todas las épocas, las ilustraciones se generan con IA en un estilo coherente (Nano Banana Pro / FLUX). Los prototipos usan placeholders.

**Reglas:** scrub atado al scroll (no autoplay), `pin` de la sección, respeta `prefers-reduced-motion` (cae a imagen estática + fechas), solo `transform`/`opacity`, lazy de assets pesados.

---

## 6. Performance · Accesibilidad · SEO

- **Performance:** webp + `srcset`, lazy salvo el hero, fuentes con `display:swap` (o self-host + preload), JS diferido, objetivo LCP < 2.5s.
- **Accesibilidad:** contraste AA, foco visible, `alt` reales, navegación por teclado, `prefers-reduced-motion`, áreas táctiles ≥ 44px.
- **SEO:** `<title>`/meta por sección, **JSON-LD `CafeOrCoffeeShop`** (dirección, horarios, geo, rango de precios), Open Graph, sitemap, dominio propio (cafedeljardin.net). Keywords: "café de especialidad Pocitos", "merienda Montevideo", "casona 1923".

---

## 7. Plan de trabajo

1. ✅ Mock de dirección (single-file) — referencia visual.
2. ✅ Plan (este documento).
3. ⏳ Prototipos de animación A y B (standalone, para decidir).
4. ⏳ Scaffold Astro: tokens + componentes + data + wiring GSAP/Lenis.
5. ◻︎ Conseguir fotos reales + generar ilustraciones de la timeline.
6. ◻︎ Integrar la animación elegida en `CasonaTimeline`.
7. ◻︎ Pulido (Emil pass), QA performance/accesibilidad, SEO/JSON-LD.
8. ◻︎ Deploy (Netlify/GitHub Pages) + dominio.

## 8. Decisiones abiertas

- Enfoque de animación: **A vs B** (decidir tras ver los prototipos).
- ¿Fotos reales disponibles? (pedir al café o sesión de fotos).
- ¿Bilingüe ES/EN? (el actual tiene toggle EN).
- ¿Lo armamos como propuesta para venderles el rediseño, o ya con su OK?
