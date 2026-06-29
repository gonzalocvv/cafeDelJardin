#!/usr/bin/env bash
# Descarga las imágenes reales de cafedeljardin.net a esta carpeta (sitio/public/assets/img/).
# Uso:  cd "sitio/public/assets/img" && bash descargar-imagenes.sh
set -euo pipefail
BASE="https://cafedeljardin.net"

ARCHIVOS=(
  "LogoTransparente.webp"
  "hero-background.webp"
  "foto1923.webp"
  "fuego.webp"
  "amasar.webp"
  "FotoCafeComprimida.webp"
  "imagen1.webp"
  "sconesss.webp"
  "SCONWICH.webp"
  "PanNuez2.webp"
  "cafecremoso.webp"
  "homebebidas.webp"
  "Churros.webp"
  "novedad-chocolate.webp"
  "brunch.webp"
  "cumple.webp"
  "Celebracion.webp"
)

ok=0; fail=0
for f in "${ARCHIVOS[@]}"; do
  if curl -fsSL "$BASE/$f" -o "$f"; then
    echo "✓ $f"; ok=$((ok+1))
  else
    echo "✗ $f (no se pudo)"; fail=$((fail+1))
  fi
done
echo "---"
echo "Listo: $ok descargadas, $fail con error."
