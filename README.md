# Ligüerre de Ara 3D

Paseo 3D interactivo por **Ligüerre de Ara** (Fiscal, Huesca, comarca del Sobrarbe — Pirineo Aragonés), construido con Three.js y Vite a partir de datos geográficos oficiales abiertos de España.

## Enlace en vivo

- **Jugar / pasear en el navegador:** https://murillo113.github.io/liguerre-de-ara-3d/

## Controles

- **Caminar / volar:** `WASD` o teclas de flecha (`Shift` para ir más rápido).
- **Vista Dron:** `Espacio` / `E` para subir, `Q` / `C` para bajar, o rueda del ratón.
- **Mirar:** arrastra con el ratón directamente sobre la escena (o pulsa **Inmersivo** / doble clic para controlar la cámara con el ratón libre; `ESC` para salir).
- **Luz del día:** cambia entre *Amanecer*, *Mañana*, *Mediodía* y *Atardecer* (se encienden las farolas).
- **Minimapa y puntos de interés:** haz clic en el mapa real PNOA para desplazarte o usa los botones *Calle Única*, *Iglesia*, *Mirador* y *Río Ara*.
- **Casas y fotos:** haz clic en cualquier edificio (o activa **Casas / Fotos**) para ver su código (`C-01`, `C-27`, etc.) y referencia catastral, o probar una foto propia directamente sobre la fachada principal.

## Desarrollo en local

Necesitas [Node.js](https://nodejs.org/) (v18+ recomendado):

```bash
npm install
npm run dev
```

Para regenerar la compilación estática publicada en `docs/` (GitHub Pages):

```bash
npm run build
rm -rf docs && cp -r dist docs && touch docs/.nojekyll
```

Para volver a descargar y procesar los datos reales del IGN y del Catastro:

```bash
python3 scripts/fetch_gis.py
```

## Datos abiertos utilizados

- **Relieve (MDT):** Instituto Geográfico Nacional (IGN / CNIG) — servicios WCS INSPIRE (`Elevacion25830_2` y `Elevacion25830_25`, CC BY 4.0).
- **Ortofotos aéreas (PNOA):** Plan Nacional de Ortofotografía Aérea — IGN / CNIG (CC BY 4.0).
- **Edificios y direcciones:** Dirección General del Catastro — servicios WFS INSPIRE (`BU:Building`, `BU:BuildingPart`, `AD:Address`).
