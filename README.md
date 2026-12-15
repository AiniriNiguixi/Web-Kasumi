# KASUMI · Guía para editar la web

La web es una carpeta normal: no necesita instalar nada.

## 1. Abrirla en tu ordenador
Haz doble clic en `index.html`. Se abrirá en tu navegador.

## 2. Subirla a Hostinger
1. Entra en Hostinger → **Administrador de archivos** del dominio.
2. Abre la carpeta `public_html`.
3. Arrastra **todo el contenido** de esta carpeta (incluido `.htaccess`) y espera a que termine.

## 3. Cambiar nombre, textos y datos del negocio
Abre `lib/manifest.js` con el Bloc de notas. Todo lo que está entre comillas `'...'` es texto editable.
Cambia solo lo que hay entre comillas. Lo que aparece entre [CORCHETES] es provisional. Guarda el archivo.

## 4. Modificar los productos
En `manifest.js`, busca `products`. Cada sake es un bloque `{ ... }` con nombre, origen, pulido, graduación, notas, descripción y temperatura. Para añadir uno, copia un bloque completo y pégalo detrás de una coma.

## 5. Cambiar precios
En cada producto, la línea `price: '[00,00 €]'`. Escribe, por ejemplo, `price: '24,00 €'`.

## 6. Sustituir fotografías
Guarda las fotos en `assets/img/` con el nombre exacto que busca la web (mira `assets/img/LEEME.txt`). Mejor en formato WebP y de unos 1600 px de ancho como máximo.

## 7. Teléfono y WhatsApp
En `manifest.js`, bloque `contact`:
- `phone`: cómo se ve (+34 600 000 000)
- `phoneHref`: `tel:+34600000000` (sin espacios)
- `whatsappHref`: `https://wa.me/34600000000` (código de país + número, sin + ni espacios)

## 8. Instagram
`instagram` es el texto visible (@tucuenta) e `instagramUrl` el enlace (https://instagram.com/tucuenta).

## 9. Si los cambios no aparecen
1. Pulsa **Ctrl + F5** (en Mac, Cmd + Mayús + R).
2. Si sigue igual, abre `index.html`, busca `?v=20261204` (aparece 3 veces) y cambia el número por la fecha de hoy, por ejemplo `?v=20270115`. Guarda y vuelve a subir `index.html`.

## El pergamino
En la sección «El arte del sake», su texto está en `manifest.js` → `scroll`.

## Pantalla de carga (caligrafía)
Los trazos están dentro de `index.html` (bloque `#splash`). La duración total se controla con `data-total` (milisegundos). El botón «Saltar» permite entrar antes.
Crédito: el orden de trazos del kanji 霞 procede de KanjiVG (CC BY-SA 3.0, kanjivg.tagaini.net).
