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

Modos de cada demo: `#qr` (solo carta), `#mesa-4` (pedido marcado como mesa 4), `#nombre-producto` (abre ese producto en las 3D).

## Publicar en Cloudflare Pages

Workers & Pages → Create → Pages → Connect to Git → `2222bull/utilia`.
Framework preset: None. Build command: vacío. Output directory: `/`.
Cada push a `main` publica solo.

## WhatsApp

En `index.html`, al final, `const WHATSAPP = ""`. Poner el número (ej. `59899123456`) y todos los botones de contacto pasan de Instagram a WhatsApp.

Marcas, precios y datos de las demos son de muestra.
