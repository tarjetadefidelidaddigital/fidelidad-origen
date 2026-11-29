# Tarjeta de fidelidad 100 % local

> **Versión 3.2.0 · 28 nov 2026 · preview de ejemplo.** Alcance cerrado: 3 QRs fijos, un solo estado (el del cliente), una sola página privada de QRs para el negocio. Ver `VERSION.md` y **`MODELO-AMENAZAS.md`**.

Tres QRs que enseña el negocio en una **tienda ficticia de ejemplo** («Panadería Demo»). El negocio solo los muestra: no interviene en cada visita ni recibe datos.

1. **QR 1 · Instalar** → abre la PWA del cliente una vez (internet solo esa vez).
2. **QR 2 · Sello** → el cliente lo escanea en cada visita y su móvil le pone el sello del día (o de la semana).
3. **QR 3 · Reclamar premio** → con la tarjeta completa, lo escanea y su móvil anota el premio y empieza otra tarjeta.

No hay servidor, cuentas, nube, suscripciones ni push. Todo vive en IndexedDB del móvil del cliente.

> ⚠️ **Lee antes de imprimir:** los QRs 2 y 3 funcionan **por confianza**. El sello y la reclamación los calcula el móvil del cliente. El negocio no recibe nada, no sabe quién escaneó y no puede corregir el contador. Cambiando la fecha o editando los datos se puede saltar. Sirve para premios pequeños. Detalles completos en `MODELO-AMENAZAS.md`.

> 🔒 **Enlace privado del negocio:** `qrs-a21835caeb0f.html` no está enlazado desde la portada y lleva `noindex`. Aun así, en un alojamiento estático cualquiera con esa URL puede verlo. No lo compartas. No hay PIN ni login: son decisiones deliberadas del alcance.

---

## 1. Subir el proyecto (una vez) — recomendado: GitHub Pages

**Recomendado: GitHub Pages.** Es gratis, da HTTPS y la URL **no caduca**, justo lo que necesita un QR impreso.

1. Crea una cuenta gratis en `github.com` (o entra con la que tengas).
2. **New repository** → nombre, por ejemplo `preview` → **Public** → *Create repository*.
3. **Add file → Upload files** → arrastra **todo el contenido** de esta carpeta (`index.html`, `cliente.html`, `qrs-a21835caeb0f.html`, `css`, `js`, `icons`, manifiesto, `sw.js`, `MODELO-AMENAZAS.md`) → **Commit changes**.
4. **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: `main` → carpeta `/(root)` → **Save**.
5. Espera 1–2 min. Tu URL será `https://TU-USUARIO.github.io/TU-REPO/`.
6. Guarda la URL privada `.../qrs-a21835caeb0f.html` y no la pongas en la portada.

> Las rutas son relativas (`./`), así que funcionan igual en la raíz que en una subcarpeta. El QR de instalar se genera solo desde la URL donde se abra la app.

**Alternativa:** Netlify con cuenta. Sin cuenta el sitio es temporal; **reclámalo antes de imprimir el QR**. Vercel Drop sin cuenta caduca en 30–60 min: no lo uses para un QR fijo.

Para probar en el ordenador: `powershell -File servir-local.ps1` y abre `http://localhost:8765/`.

⚠️ Con doble clic (`file://`) se ve la interfaz, pero **cámara y Service Worker no funcionan**. Para el uso real hace falta HTTPS (o localhost).

---

## 2. El negocio: única página y primeros pasos

1. Abre `https://TU-URL/qrs-a21835caeb0f.html` en el móvil u ordenador del local.
2. Comprueba que se dibujan los tres QRs.
3. Pulsa **«🖨️ Imprimir el cartel»** y pega los tres juntos en el mostrador.
4. Enseña los QRs a los clientes. No hay nada más que configurar ni ningún dato que guardar.

> 🏪 Los QRs ya llevan los datos de «Panadería Demo» (3 sellos, barra gratis, sello diario). En la versión final se generan con los datos del formulario.

**Si cambias premio, sellos o frecuencia, imprime los QRs 2 y 3 otra vez**: llevan esos datos escritos dentro. El ID de negocio no cambia.

---

## 3. El cliente: primera vez y cada visita

**Primera vez**

1. Escanea el QR 1 (con internet solo la primera vez).
2. Instala la app en pantalla de inicio.
3. Escribe nombre, apellidos y fecha de nacimiento → **Crear mi tarjeta**. Sin esos tres datos no se puede sellar ni reclamar.
4. Se activan los 3 avisos locales (ver apartado 6).

**Cada visita (sin internet)**

1. Abre la app → **«Escanear sello del local»**.
2. Apunta al QR 2 que te muestra el local.
3. Sale `✅ Sello de Panadería Demo — Racha N`. Al completar la tarjeta (3 de 3) aparece `🎁 ¡TARJETA COMPLETA!`.

**Cuando complete la tarjeta**

1. Pulsa de nuevo **«Escanear QR del local»** y apunta al QR 3.
2. Sale `🎉 ¡PREMIO RECLAMADO!`. Muestra ese mensaje en el local.
3. El ciclo vuelve a 0; el total de sellos y el historial no se borran.
4. Si faltan sellos, avisa de cuántos. Escanear el QR 3 dos veces no suma dos premios.

También funciona con la **cámara nativa**: al escanear un QR se abre la app y aplica la acción. Si no hay cámara o permiso, el modal tiene **«Pegar el código aquí»**.

---

## 4. Reglas de los QRs 2 y 3

### QR 2 · Sello

```json
{ "t": "sello-diario", "v": 2, "id": "6e36f93dcfb73a33",
  "negocio": "Panadería Demo", "premio": "Barra gratis",
  "cada": 3, "frecuencia": "diario" }
```

- Un sello por periodo como máximo: si ya escaneó hoy, sale «Ya sellaste hoy. Vuelve mañana.»
- Si el sello anterior fue el periodo anterior, la racha sube 1; si no, empieza en 1.
- Cada `cada` sellos → tarjeta completa (máximo 30).
- Fechas en **hora local**, no UTC.
- El `id` evita mezclar locales, pero **no es una firma**: está en claro en el QR.

### QR 3 · Reclamar premio

```json
{ "t": "reclamar-premio", "v": 1, "id": "6e36f93dcfb73a33",
  "negocio": "Panadería Demo", "premio": "Barra gratis" }
```

- Solo deja reclamar si el ciclo llegó a `cada`.
- Al reclamar: suma 1 a `premios_reclamados`, guarda fecha, añade entrada `tipo: "premio"` al historial y pone el ciclo a 0.
- El `id` debe coincidir con el del QR 2.
- No envía nada al negocio.

---

## 5. Copias de seguridad (obligatorias cada semana)

- **Cliente:** Ajustes → «Exportar mi tarjeta» → `fidelidad-cliente-AAAA-MM-DD.json`. Es lo valioso.
- No hay cuenta desde la que recuperar una tarjeta perdida: **sin copia, se pierde**.
- Para cambiar de móvil: instala la app e importa el `.json` desde Ajustes.
- El negocio no tiene copia que hacer: no guarda configuración ni datos. Si pierde el enlace privado, se le entrega otro.

Los `.json` son editables y no cifran nada. Quien tenga el archivo puede fabricar una tarjeta.

---

## 6. Notificaciones (solo locales, personalizadas)

| Cuándo | Aviso |
| --- | --- |
| Mañana a las 10:00 (y al sellar) | **⏰ Jose, recuerda tu sello diario** |
| Cumpleaños a las 09:00 | **🎂 Feliz cumpleaños, Jose García!** |
| 25 de diciembre a las 09:00 | **🎄 Feliz Navidad, Jose** + nombre del negocio |

No es push: no hay FCM ni servidor. iOS 16.4+ e instalada en pantalla de inicio; el SW solo espera hasta 7 días, así que cumpleaños y Navidad se reprograman al abrir la app (y se revisan cada hora mientras está abierta). Si el móvil está apagado, el aviso aparece al abrir. 29 de febrero → 28 en años no bisiestos. **Los temporizadores no son fiables**: trátalos como recordatorios, no como alarma.

---

## 7. Límites y prueba de humo

Ver `MODELO-AMENAZAS.md` para el modelo completo. Resumen:

- Un sello al día es una convención del móvil, no una garantía del local.
- Cualquiera puede escanear los cartelitos desde casa; no hay prueba de compra.
- El cliente puede cambiar la fecha, reinstalar, editar IndexedDB o importar un JSON fabricado.
- El negocio no ve esos sellos y no puede corregirlos.
- Un negocio = una URL. No hay multi-local en esta preview.

**Prueba de humo antes de imprimir (1 minuto):**

1. Abre `qrs-a21835caeb0f.html` y comprueba que los 3 QRs se dibujan.
2. Pulsa «Imprimir»: la vista previa debe mostrar **solo el cartel con los 3 QRs** y sus cartelitos, sin botones, sin el aviso de enlace privado y sin el JSON crudo.
3. En otro móvil (o en el mismo, con la cámara), abre `cliente.html`, completa el alta y pulsa «Escanear QR del local».
4. Enseña el QR 2 impreso a la cámara: debe aparecer el sello y la racha. Repite: debe decir «Ya sellaste hoy».
5. Si no hay cámara, usa «Pegar el código aquí» con el texto del QR 2. Comprueba que el botón funciona **una sola vez** por escaneo.
6. Con la tarjeta completa, escanea el QR 3. Comprueba el mensaje de premio y que el ciclo vuelve a 0.
7. Mira el chip de la racha tras dejar pasar un periodo: el número y el aviso «Racha perdida» deben coincidir.

> En el equipo donde se preparó esta versión el permiso de cámara estaba denegado, así que la prueba automatizada se hizo con «Pegar el código aquí». El paso 4 con cámara física sigue siendo obligatorio en tu móvil antes de imprimir los carteles.

---

## 8. Estructura

```
fidelidad-local/
├── index.html                 portada pública (solo «Abrir mi tarjeta»)
├── cliente.html               PWA del cliente
├── qrs-a21835caeb0f.html      página privada del negocio con los 3 QRs
├── MODELO-AMENAZAS.md         alcance y límites (manda)
├── INSTRUCCIONES.md           esta guía
├── README.md / VERSION.md / PLANTILLA-DATOS.md
├── manifest-cliente.json
├── sw.js                      cache offline + avisos locales
├── css/estilos.css
├── js/
│   ├── util.js                fechas, periodos, URL, toasts, ID aleatorio
│   ├── db-cliente.js          IndexedDB del cliente (tarjeta e historial)
│   ├── qr-scan.js             cámara + validación de los QRs 2 y 3
│   ├── flujo-qr.js            flujo de escaneo compartido (cerrojo procesando)
│   ├── qr-gen.js              generador de los 3 QRs fijos
│   ├── backup.js              export/import JSON
│   ├── notif.js               avisos locales
│   └── vendor/                idb, qrcodejs y html5-qrcode (locales)
├── icons/                     2 PNG (192 y 512 del cliente)
├── generar-iconos.ps1         opcional: regenera iconos
└── servir-local.ps1           opcional: servidor de prueba
```

Protocolo QR:
- QR 1: `URL/cliente.html`.
- QR 2: `{ "t":"sello-diario", "v":2, "id":"16hex", "negocio", "premio", "cada", "frecuencia" }`.
- QR 3: `{ "t":"reclamar-premio", "v":1, "id":"16hex", "negocio", "premio" }`.
- **No hay otros QRs.** No hay QR de identidad ni QR de respuesta.

---

## 9. Personalizar

- Colores: variables en `css/estilos.css` (`--ambar`, `--tinta`, `--crema`).
- Iconos: sustituye los PNG de `icons/` o ejecuta `generar-iconos.ps1`. Apple ya tiene `apple-touch-icon` en `index.html`, `cliente.html` y en la página privada de QRs.
- Negocio, premio, frecuencia y sellos: se escriben en `qrs-a21835caeb0f.html` (1–30). En la versión final se generan desde el formulario.
- Si cambias archivos, sube `sw.js` con caché nueva (ahora `fidelidad-v19`) para que los móviles descarguen la versión nueva.

Librerías incluidas (MIT): `idb` 7 (Jake Archibald), `qrcodejs` 1.0.0, `html5-qrcode` 2.3.8. Servidas desde `js/vendor/`. El `qrcodejs` lleva un parche local para nombres acentuados («Panadería»).
