# Guía de colaboración — Ligüerre de Ara 3D

¡Gracias por colaborar en la reconstrucción 3D de **Ligüerre de Ara** (Fiscal, Huesca)! Esta guía explica cómo participar tanto **sin programar** como **añadiendo código y casas nuevas**.

---

## 1. Colaborar sin programar (fotos, nombres y detalles)

1. Abre el paseo 3D: https://murillo113.github.io/liguerre-de-ara-3d/
2. Haz clic sobre cualquier edificio para ver su **código catastral en el juego** (por ejemplo `C-07`, `C-12`, `C-27`).
3. Abre un Issue nuevo usando la plantilla correspondiente:
   - https://github.com/Murillo113/liguerre-de-ara-3d/issues/new/choose
   - Elige **«Aportar fotos o detalles de una casa»** y arrastra tus fotos en la descripción indicando el código y la fachada.
4. **Importante sobre derechos:** sube únicamente **fotos propias o libres de derechos**. No subas capturas de Google Street View con marca de agua; los colaboradores las usamos solo como referencia para modelar las casas en 3D real.

---

## 2. Colaborar con código (añadir casas en 3D o mejoras)

### Requisitos y arranque en local

Necesitas [Node.js](https://nodejs.org/) (v18+ recomendado) y `git`:

```bash
git clone https://github.com/Murillo113/liguerre-de-ara-3d.git
cd liguerre-de-ara-3d
npm install
npm run dev
```

Si no tienes permisos directos en el repositorio, pulsa primero **Fork** en GitHub y clona tu copia.

### Añadir una casa nueva (1 archivo por casa)

El proyecto separa cada edificio personalizado en su propio archivo dentro de `src/houses/` para que varias personas puedan trabajar a la vez sin conflictos:

1. Crea una rama nueva:
   ```bash
   git checkout -b casa-c07
   ```
2. Consulta el edificio en `public/data/village.json` (buscando por `"id": "C-07"`): verás sus volúmenes (`parts`), plantas (`floors`), coordenadas locales (`X` = Este, `Z` = Sur) y `entrance`.
3. Copia la plantilla `src/houses/_template.js` a `src/houses/c07.js` y renombra la función exportada a `buildHouseC07`.
   - Usa los helpers compartidos de `src/houses/helpers.js` (`addBox`, `buildWallQuad`, `createFacadePlacer`, `addUnifiedGableRoof`, `addFlatWingRoofCap`, `registerCollisionPoly`).
   - Si necesitas nuevas texturas o materiales procedurales, añádelos en `src/textures.js`.
4. Registra la casa en `src/houses/index.js`:
   ```js
   import { buildHouseC07 } from './c07.js';

   const CUSTOM_HOUSES = {
     'C-01': buildHouseC01,
     'C-14': buildHouseC14,
     'C-07': buildHouseC07,
   };
   ```
5. Prueba la casa en local (`npm run dev`), comprueba que no haya errores en la consola del navegador y revisa tanto **Mañana** como **Atardecer** (si incluye farol).
6. Compila la versión de GitHub Pages:
   ```bash
   npm run build:pages
   ```
7. Haz commit, sube tu rama y abre un **Pull Request** hacia `main`:
   ```bash
   git add .
   git commit -m "Modelar Casa C-07 en 3D"
   git push -u origin casa-c07
   ```

### Normas rápidas
- **No subas** capturas de Google Street View ni imágenes con derechos de autor al repositorio.
- **Un Pull Request por casa o mejora concreta** facilita revisarlo y evita conflictos en `docs/`.

---

## 3. Notas para el administrador del repositorio (`Murillo113`)

### Invitar colaboradores con acceso directo
- Ve a **Settings → Collaborators** (`https://github.com/Murillo113/liguerre-de-ara-3d/settings/access`), pulsa **Add people** e introduce su usuario de GitHub.

### Proteger la rama `main` (recomendado)
- En **Settings → Branches**, añade una regla para `main` activando **Require a pull request before merging** para revisar los cambios antes de que se publiquen en la web.

### Opcional: publicar con GitHub Actions en lugar de commitear `docs/`
Ahora mismo el sitio se publica directamente desde la carpeta `docs/` de `main` mediante `npm run build:pages` (no requiere Actions). Si en el futuro prefieres que GitHub compile automáticamente al hacer *merge* en `main` y evitar conflictos en `docs/`:

1. En **Settings → Pages → Source**, cambia a **GitHub Actions**.
2. Crea `.github/workflows/deploy.yml` desde la web de GitHub con este contenido:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build-and-deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```
