# Utilia

Web de Utilia y demos de cartas online. Sitio estático: no necesita build.

| Ruta | Qué es |
|---|---|
| `/` | Web de Utilia |
| `/burger/` | Burger Bull · Carta 3D |
| `/pizza/` | Pizza Bull · Carta 3D |
| `/cafe/` | Bull Café · Carta 3D |
| `/bull/` | Burger + Pizza Bull, carta 3D combinada |
| `/pizza-simple/` | Pizza Bull · carta simple |
| `/brand/` | Logo e ícono |
| `/desborde/` | **Desborde** (cliente en prueba) · carta 3D + web completa con fotos reales |
| `/desborde/panel/` | Panel de Desborde (contraseña privada, se guarda solo el hash en `functions/_lib.js`) |

Modos de cada demo: `#qr` (solo carta), `#mesa-4` (pedido marcado como mesa 4), `#nombre-producto` (abre ese producto en las 3D).

## Publicar en Cloudflare Pages

Workers & Pages → Create → Pages → Connect to Git → `2222bull/utilia`.
Framework preset: None. Build command: vacío. Output directory: `/`.
Cada push a `main` publica solo.

## WhatsApp

En `index.html`, al final, `const WHATSAPP = ""`. Poner el número (ej. `59899123456`) y todos los botones de contacto pasan de Instagram a WhatsApp.

Marcas, precios y datos de las demos son de muestra.

## Panel del local (cartas editables)

- Panel de la demo: `/burger/panel/` (contraseña `bull2026`). Cambios en precios, textos, agotados, ingredientes sin stock, extras y productos nuevos con foto.
- La carta carga los cambios desde `/api/menu/<local>` y los aplica con `ovr.js` sobre la carta base (`menu.js`).
- Backend: Cloudflare Pages Functions (`functions/`) + base D1 vinculada como `DB`. Las tablas se crean solas.
- Fotos de clientes reales quedan "pendientes" hasta aprobarlas. Las demos se aprueban solas.
- Administración (solo Douglas): variable `ADMIN_KEY` (mín. 12 caracteres) en el proyecto de Cloudflare.
  - `GET/POST /api/admin/photos` con header `x-admin-key` → ver y aprobar fotos.
  - `POST /api/admin/pass` `{ slug, password }` → crear la contraseña del panel de un local.

## Servicio de sala (pedidos desde la mesa)

- Cliente: la carta con `#mesa-N` manda el pedido a la cocina (`sala.js`), muestra botones Llamar al mozo / Pedir la cuenta y el estado del pedido (Recibido → En cocina → Listo).
- Personal: `/burger/sala/` (misma contraseña del panel). Pedidos en tres columnas, llamados arriba, sonido y vibración al entrar algo nuevo. Se actualiza cada 3 s.
- API: `POST /api/pedido/<local>`, `GET /api/pedido/<local>/<id>`, `POST /api/llamar/<local>`, `GET/POST /api/sala/<local>`.
