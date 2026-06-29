# "La casona a través del tiempo" — enfoque B (secuencia estilo Apple)

Decidido: **secuencia scrubbeada con el scroll**. El insumo ideal es un **clip cinematográfico de la casona** (generado con IA), del que se sacan los frames.

## Dos técnicas (elegir según cómo quede)

### 1) Frame-sequence sobre canvas  ← recomendado (lo que hace Apple)
Se precargan N imágenes (frames del clip) y se pinta `drawImage(frames[idx])` según el progreso del scroll.
- **Pro:** scrubbing perfectamente suave en ambos sentidos, control total.
- **Contra:** más peso (N webp) y hay que precargar.
- Es lo que ya está cableado en `sitio/src/components/CasonaTimeline.astro` (hoy con un frame procedural placeholder; se reemplaza por los frames reales).

### 2) Video scrubbeado (`video.currentTime` atado al scroll)
Un `<video>` (el clip de Dreamina/Seedance) cuyo `currentTime` se mueve con el scroll.
- **Pro:** un solo archivo, simple, directo del clip IA.
- **Contra:** el seek puede ser entrecortado salvo que el video se reencodee "todo keyframes" (`-g 1`). Por eso, para que quede fino, conviene pasar a frames igual.

## Pipeline con Dreamina / Seedance 2.0

1. **Generar el clip** (5–10 s) de la casona evolucionando. Cámara lenta, un solo movimiento continuo (dolly / push-in) para que el scrub se sienta natural.
2. **Exportar a frames** con ffmpeg:
   ```bash
   # ~48 frames, escalados a 1280 de ancho, webp
   ffmpeg -i casona.mp4 -vf "fps=48/DURACION,scale=1280:-1" sitio/public/assets/casona/frame_%04d.webp
   ```
3. **Enchufar en el componente:** reemplazar `drawFrame()` procedural por:
   ```js
   const TOTAL = 48, frames = [];
   for (let i = 0; i < TOTAL; i++) { const im = new Image(); im.src = `/assets/casona/frame_${String(i+1).padStart(4,'0')}.webp`; frames.push(im); }
   function drawFrameReal(t){ const f = frames[Math.min(TOTAL-1, Math.round(t*(TOTAL-1)))]; if(f&&f.complete){ /* cover */ ctx.drawImage(f,0,0,cv.width,cv.height); } }
   ```
   (esperar a que precarguen antes de habilitar el scrub).

## Idea de prompt para el clip (Seedance / Dreamina)
> Plano fijo, dolly lentísimo hacia una casona uruguaya de 1923 en Pocitos, estilo cinematográfico cálido. La escena transiciona suavemente de amanecer brumoso (fachada recién construida, calle de tierra) a un atardecer dorado actual (cartel "Café del Jardín", ventanas encendidas, árboles frondosos). Paleta verde botella, dorado y crema. Luz suave, grano sutil, sin texto. Movimiento continuo y estable, ideal para scrubbing.

Tips: pedir **un solo movimiento continuo** (no cortes), 24–30 fps, y la mayor resolución posible. Si el clip "salta", generar 2–3 tramos y empalmarlos con keyframes (Higgsfield encadena first/last frame). Para probar barato: Seedance/Dreamina; para la versión final con más calidad: Veo / Kling.

## Pendientes
- Generar el/los clips y elegir el mejor.
- Decidir resolución/cantidad de frames (balance peso ↔ suavidad).
- Ajustar el HUD (años 1923 → 2022 → 2024 → hoy) a los momentos del clip.
