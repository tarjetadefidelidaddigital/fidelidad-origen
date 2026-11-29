# Historial de versiones

> Las secciones de **v3.1.0 y anteriores son históricas**: describen decisiones ya retiradas (modo verificado, PIN, tokens, panel de negocio). La verdad vigente está en `MODELO-AMENAZAS.md` y en la sección v3.2.0 de abajo.

## v3.2.0 — 28 nov 2026 (preview de ejemplo · última versión)

Ajuste del modelo de negocio: se vende **un enlace privado de QRs al negocio**; el negocio solo enseña los QRs a sus clientes.

### Quitado

- **`Soy la dueña · entrar`** y el botón público «Los 3 QRs del mostrador» de `index.html`: la portada pública solo abre la tarjeta del cliente.
- **`duena.html`**, `manifest-duena.json`, `js/db-duena.js` y los iconos `duena-192/512.png`: ya no hay panel de configuración ni base de datos del negocio.
- **`mostrador.html`**: sustituido por una única página privada de QRs.
- Bloque «Límites, sin letra pequeña» de la portada, avisos negativos de `cliente.html` y de la página de QRs. Los límites siguen documentados en `MODELO-AMENAZAS.md`, que no se muestra al cliente.

### Añadido / cambiado

- **`qrs-a21835caeb0f.html`**: única página del negocio, con los 3 QRs fijos, botón de impresión, `noindex` y nombre de archivo no adivinable. No está enlazada desde ninguna página pública.
- `index.html` y `cliente.html` ya no mencionan al negocio; el cliente solo ve su tarjeta y los QRs que le enseñan.
- Service Worker en `fidelidad-v19` (19 recursos: quita los archivos del panel y añade la página privada de QRs).
- Documentación reescrita (`README.md`, `INSTRUCCIONES.md`, `PLANTILLA-DATOS.md`, `MODELO-AMENAZAS.md`) para el nuevo modelo. Queda pendiente la cámara física.

### Prueba realizada

- Comprobado en local: portada sin accesos de negocio, cliente sin avisos negativos, página privada con los 3 QRs dibujados.
- Prueba de humo completa: alta → sello (día 1, 2 y 3) → tarjeta completa → premio → doble premio evitado → sello duplicado evitado → racha perdida. Sin errores de consola.
- Impresión revisada en modo `print`: solo el cartel con los 3 QRs; se ocultan botones, avisos privados y el JSON crudo.
- Service Worker verificado en `fidelidad-v19` con 19 recursos precargados.
- **Cámara real sigue pendiente**: el permiso estaba denegado en el equipo de desarrollo; no se marca como verificada hasta probarla en un móvil.

---

## v3.1.0 — 27 nov 2026

Recorte de alcance antes de revisión: se elimina primero lo que no debía existir y después se arregla lo que queda.

### Quitado

- **Modo verificado** de `cliente.html` y `duena.html`: no verificaba nada (sin firma, sin servidor) y obligaba a dos escaneos. Desaparecen el QR de identidad, el QR de respuesta, `parsearIdentidad()`, `parsearRespuesta()`, `codigoIdentidad()` y `urlRespuesta()`.
- **Tokens**: ya no hay token de cliente ni «Pegar/Cambiar mi token». `Util.randomToken()` pasa a ser `Util.randomId()` y solo da el ID del local dentro del QR.
- **Escáner de la dueña**, lista de clientes, registro de sellos, «Enviar estado», «Token nuevo» y los stores `clientes`/`sellos` de `db-duena.js`.
- **PIN**: no era cifrado y con 3 QRs fijos no hacía falta. La dueña entra directa.
- Copia de la dueña con datos de clientes: ahora solo exporta su configuración (`fidelidad-config-AAAA-MM-DD.json`).

### Arreglado

- **Nuevo `js/flujo-qr.js`**: un único flujo de escaneo con el cerrojo `procesando` bien puesto en `finally`. Se acaba el copy-paste entre dos HTML.
- **`MODELO-AMENAZAS.md`**: decide el alcance por valor del premio. QRs de confianza, reloj del cliente editable, JSON falso, sin firma, sin push, iOS 16.4+, backup semanal, un solo estado.
- **Copy honesto**: «un sello al día» se dice convención, no garantía; se añade letra pequeña visible en cliente, dueña, portada y mostrador.
- **Racha**: se corrige antes de pintar el chip, así que el número y el aviso «Racha perdida» ya no se contradicen.
- **Impresión**: botón «Imprimir» en el modal de los 3 QRs y CSS `@media print` que deja solo el cartel.
- **`apple-touch-icon`** en `index.html`, `cliente.html`, `duena.html` y `mostrador.html`.
- **`<summary>`** dentro de `<details>` en el modal de copia de la dueña (HTML válido).
- **`theme-color`** del panel oscuro cambiado a `#111827` (antes ámbar).
- **Tope de sellos** unificado a 1–30 en dueña, QR 2 y validación; antes el QR permitía hasta 100 pero la tarjeta solo pintaba 30.
- Service Worker en `fidelidad-v18` (24 recursos: añade `js/flujo-qr.js` y `MODELO-AMENAZAS.md` para que el enlace de límites funcione también sin internet).

### Prueba realizada

- En navegador local: alta → aplicar QR 2 → sello y racha → bloqueo del mismo día → QR 3 rechazado si faltan sellos → 3 sellos en días distintos → QR 3 → premio → doble reclamación evitada → chip de racha corregido tras periodo perdido. Sin errores de consola.
- Vista previa de impresión del modal de la dueña: solo el cartel, sin botones ni barra oscura.
- **Cámara real: pendiente.** En el equipo de desarrollo el permiso de cámara está denegado (`navigator.permissions.query({name:'camera'})` → `denied`), así que se validó el mismo flujo con «Pegar el código aquí». La prueba con cámara física debe hacerse en el móvil siguiendo `INSTRUCCIONES.md` apartado 7.

---

## v3.0.0 — 26 nov 2026

- **Tercer QR fijo en el mostrador:** «Reclamar premio». Solo funciona con la tarjeta completa, anota el premio en el móvil del cliente y reinicia el ciclo para la siguiente tarjeta.
- El cliente ve `3 / 3 sellos`, `🎁 ¡TARJETA COMPLETA!` y, al escanear el QR 3, `🎉 ¡PREMIO RECLAMADO!`. El historial añade entradas de premio; el total de sellos de siempre no se pierde.
- La dueña genera e imprime los **3 QRs** (instalar, sello y reclamar premio) desde «🖨️ Los 3 QRs del local».
- **Página nueva `mostrador.html`**: cartel imprimible de la tienda ficticia «Panadería Demo» con los 3 QRs ya configurados (3 sellos, barra gratis, sello diario). Es la página del local; `duena.html` queda como panel opcional.
- Cambios en `db-cliente.js`, `db-duena.js`, `qr-gen.js`, `qr-scan.js`, `util.js`, `cliente.html`, `duena.html`, `index.html`, CSS, documentación y preview.
- Service Worker en `fidelidad-v16` (22 recursos en caché).

---

## v2.4.0 — 26 nov 2026

- **Pantalla de la dueña honesta:** ya no muestra contadores de clientes, sellos ni «hoy» (siempre quedaban a cero porque el QR fijo no envía nada). Ahora explica que los sellos viven en el móvil del cliente y pone «🖨️ Los 2 QRs del local» como acción principal.
- El modo verificado queda plegado bajo «🔎 Modo verificado (opcional)»: sigue existiendo, pero **no añade ningún QR al local**. Solo dos QRs fijos en el mostrador.
- Avisos en cliente, portada, documentación y preview: la dueña no recibe datos.
- Service Worker en `fidelidad-v14`.

---

## v2.3.4 — 26 nov 2026

- La base de la dueña usa un nombre nuevo (`fidelidad-duena-v2`) con migración única desde la anterior. Así un almacenamiento local bloqueado no deja el panel en blanco.
- Service Worker en `fidelidad-v13`.

---

## v2.3.3 — 26 nov 2026

- Auditoría final: un aviso vencido **no se marca como enviado** si aún no se ha dado permiso; se reintenta al abrir la app.
- Plantilla de datos actualizada con los 3 textos de aviso personalizables.
- Service Worker en `fidelidad-v12`.

---

## v2.3.2 — 26 nov 2026

- Auditoría completa del flujo: portada actualizada y corrección de «1 días» → «1 día» en la racha.
- Service Worker en `fidelidad-v11`.

---

## v2.3.1 — 26 nov 2026

- Auditoría completa del flujo: la portada ya explica el alta con apellidos y cumpleaños y los 3 avisos.
- Service Worker en `fidelidad-v10`.

---

## v2.3.0 — 26 nov 2026

- **Alta obligatoria antes de sellar:** nombre, apellidos y fecha de nacimiento. Los perfiles antiguos vuelven a la pantalla de alta para completarlos.
- **Tres avisos locales personalizados:** `Jose, recuerda tu sello diario`, `Feliz cumpleaños, Jose García!` y `Feliz Navidad, Jose` + nombre del negocio.
- Botón **«🔔 Probar mis 3 avisos»** en Ajustes, y activación de los avisos al crear la tarjeta.
- Cumpleaños y Navidad se recalculan en cada apertura (el SW solo llega a 7 días); 29 de febrero → 28 en años no bisiestos.
- Service Worker en `fidelidad-v9`.

---

## v2.2.0 — 25 nov 2026

- **PIN eliminado del flujo normal**: la dueña entra directa al panel; el PIN queda como opción que solo se activa si se quiere (y se puede quitar desde Ajustes).
- Plantilla de datos actualizada: ya no pide PIN.
- Service Worker en `fidelidad-v8`.

---

## v2.1.0 — 25 nov 2026

- Botón **«📲 Instalar app en este móvil»** en la pantalla de bienvenida y en Ajustes. Usa `beforeinstallprompt` en Android y muestra las instrucciones en iPhone.
- Texto de alta del cliente aclarado: el nombre solo se usa en el modo verificado opcional.
- Nueva `PLANTILLA-DATOS.md` para encargar la personalización (logo, colores, textos, premio, URL final).
- Service Worker en `fidelidad-v7`.
- Añadido `mobile-web-app-capable` para evitar el aviso de meta obsoleto.

---

## v2.0.0 — 25 nov 2026

Cambio principal: **dos QRs fijos en el mostrador** y la dueña no interviene en cada visita.

### Añadido
- **QR de instalar**: abre `cliente.html` y permite instalar la PWA del cliente.
- **QR del sello**: el cliente lo escanea y su móvil aplica el sello del periodo.
- Botón **«🖨️ Los 2 QRs del local»** en `duena.html`, con opción de imprimir/copiar.
- Configuración de frecuencia **diaria / semanal** (claves `YYYY-MM-DD` / `YYYY-Www`).
- `negocio_id` de 16 hex para que un QR no mezcle datos de otro local.
- `ultimo_periodo` en cliente y dueña: **un sello por periodo** como máximo.
- Racha y premio configurables también en el QR fijo (`cada`, `premio`).
- Textos y ayuda actualizados al flujo de 2 QRs; modo verificado conservado como opcional.
- Parche local en `qrcodejs` para generar QRs con nombres acentuados («Panadería»).
- Service Worker en `fidelidad-v5` con los 21 recursos precacheados.

### Cambiado
- `cliente.html` acepta tanto el QR fijo (`t: sello-diario`) como el QR verificado (`t: sello`).
- `db-duena.js` calcula el bloqueo con `Util.claveActual()` / `Util.claveAnterior()`.
- `db-cliente.js` migra perfiles antiguos añadiendo `frecuencia` y `ultimo_periodo`.
- `INSTRUCCIONES.md` reescrito para el nuevo flujo y sus limitaciones de confianza.

### Limitación deliberada
El QR del sello **no envía señal a la dueña**: sin servidor ni dispositivo en el mostrador, el sello vive en el móvil del cliente. Es un modo **de confianza**. Para control real existe el modo verificado (cliente muestra su QR → dueña escanea → dueña devuelve QR).

---

## v1.0.0 — 24 nov 2026

Versión inicial: dos PWAs independientes, IndexedDB como única fuente de verdad, intercambio de QRs cliente↔dueña, PIN local, backup JSON, notificaciones locales y caché offline.
