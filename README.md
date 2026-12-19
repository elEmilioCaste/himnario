# Nuestro Himnario (PWA)

Aplicación web instalable (Android y iPhone) con los 205 himnos y 23 coritos del
himnario de la Iglesia Pentecostal Unida de El Salvador.

- Búsqueda por número, nombre o cualquier parte de la letra (no importan tildes ni mayúsculas).
- Casilla "Ir al himno número" con teclado numérico.
- Letra grande, ajustable con **A−/A+**, modo oscuro y favoritos.
- Botones grandes de *Anterior / Inicio / Siguiente* (también se puede deslizar el dedo).
- La pantalla no se apaga mientras se está viendo un himno.
- Funciona **sin internet** una vez abierta por primera vez.

## Comandos

```bash
npm install       # instalar dependencias (solo la primera vez)
npm run dev       # probar en la computadora: http://localhost:5173
npm run build     # generar la versión final en la carpeta dist/
npm run preview   # probar la versión final: http://localhost:4173
```

## Datos

- `src/data/himnario.json`: textos que usa la app (con correcciones ortográficas).
- `datos/himnario_tal_cual_el_pdf.json`: los mismos textos exactamente como están en el PDF.
- `datos/lista_de_correcciones.txt`: cada corrección aplicada (`r` = error de lectura del escaneo, `o` = ortografía).
- El detalle de las correcciones para revisar está en `CORRECCIONES.md`.

Formato de `himnario.json`: `{ himnos: [{ n, t, s: [{ l, v: [líneas] }] }], coritos: [...] }`
donde `n` es el número, `t` el título, `l` la parte (I, II, CORO...) y `v` las líneas.

## Publicar (GitHub Pages)

Ya está todo preparado (`.github/workflows/deploy.yml`). Al subir este proyecto a un
repositorio de GitHub en la rama `main` y activar *Settings → Pages → Source: GitHub Actions*,
se publica solo en `https://USUARIO.github.io/REPOSITORIO/`. La app usa rutas relativas,
así que funciona con cualquier nombre de repositorio. También sirve tal cual en Netlify,
Vercel o Cloudflare Pages (comando `npm run build`, carpeta `dist`).

## Instalar en el teléfono

- **Android (Chrome):** abrir la página → aparece el botón "Instalar el himnario" (o menú ⋮ → *Instalar app*).
- **iPhone (Safari):** abrir la página → botón Compartir → *Agregar a pantalla de inicio*.
