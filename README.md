# Demo Exclusive Plants

Sitio comercial premium para una marca de plantas de Valparaíso, construido con Next.js App Router, React, TypeScript y Tailwind CSS.

## Desarrollo local

```bash
npm install
npm run dev
```

Visita `http://localhost:3000`.

## Compilar para producción

```bash
npm run build
npm start
```

El repositorio es compatible con despliegue directo en Vercel.

## Personalización

Toda la información de marca está centralizada en `site.config.ts`: nombre, logo, paleta, contenido, catálogo, testimonios, FAQ y datos de contacto. Las imágenes se encuentran en `public/images`.

## Integraciones futuras

La configuración de Shopify, Mercado Pago, Meta Pixel y Analytics está preparada en `config/integrations.ts` y `.env.example`. Todas las integraciones están desactivadas hasta incorporar credenciales reales.

## Antes de publicar

Reemplaza el número de WhatsApp y el correo demostrativos de `site.config.ts` por los datos oficiales del negocio.
