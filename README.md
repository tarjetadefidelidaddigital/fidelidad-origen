# Tarjeta de fidelidad 100 % local

Preview de ejemplo de una **tienda ficticia** («Panadería Demo»): tarjeta de fidelidad sin servidor, sin cuentas y sin internet después de la primera instalación.

## Alcance cerrado (v3.2.0 · preview)

- **3 QRs fijos** que enseña el negocio: instalar, sello del día, reclamar premio.
- El cliente guarda **su tarjeta en su móvil** (IndexedDB): es la única fuente de verdad.
- El negocio **no guarda datos de clientes**: recibe un enlace privado con los QRs ya generados y los enseña en el local.
- Alta obligatoria: nombre, apellidos y cumpleaños. 3 avisos locales: sello, cumpleaños y Navidad.
- Sin backend, APIs, nube, cuentas ni push real. Primera instalación con internet; después modo avión.

## Páginas

1. **`index.html`** — portada pública. Solo «Abrir mi tarjeta». No muestra QRs ni acceso de negocio.
2. **`cliente.html`** — tarjeta del cliente: alta, cámara, tarjeta visual, historial, avisos y copia `.json`.
3. **`qrs-a21835caeb0f.html`** — página privada del negocio con los 3 QRs y botón de impresión. No está enlazada desde la portada.

> En alojamiento estático **no se puede garantizar privacidad real**: quien consiga el enlace privado podrá ver los QRs. Para privacidad verdadera haría falta login/servidor, incompatible con «0 € y 100 % local». La página lleva `noindex` y un nombre de archivo no adivinable.

## Antes de imprimir

Lee **`MODELO-AMENAZAS.md`**. Resumen: los QRs 2 y 3 son **de confianza**. El móvil del cliente comprueba la fecha, pero cualquiera puede cambiarla o editar sus datos. Vale para premios pequeños (un café, una barra); para un premio de 20 € hace falta servidor.

## Uso rápido

- Negocio: abre la página privada de los QRs → «Imprimir el cartel».
- Cliente: escanea el QR 1, instala la app y abre `cliente.html`.
- Documentación completa: `INSTRUCCIONES.md`. Historial: `VERSION.md`. Datos a personalizar: `PLANTILLA-DATOS.md`.
- Vista previa visual: `PREVIEW-EJEMPLO.html` / `PREVIEW-EJEMPLO.png`.

## Publicación

GitHub Pages (gratis, HTTPS y URL permanente). Sube toda esta carpeta al repo y activa **Settings → Pages → Deploy from a branch → main → /(root)**. La URL pública será `https://TU-USUARIO.github.io/TU-REPO/`. El QR de instalar se genera solo desde la URL donde esté publicado `cliente.html`.

> Versión 3.2.0 · 28 nov 2026 · caché `fidelidad-v19` (19 recursos).
