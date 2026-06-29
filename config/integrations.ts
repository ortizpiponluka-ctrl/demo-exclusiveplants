import { siteConfig } from "@/site.config";

export const integrations = {
  shopify: { enabled: siteConfig.integrations.shopify.enabled, storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN },
  mercadoPago: { enabled: siteConfig.integrations.mercadoPago.enabled, publicKey: process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY },
  metaPixel: { enabled: siteConfig.integrations.metaPixel.enabled, pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID },
  analytics: { enabled: siteConfig.integrations.analytics.enabled, measurementId: process.env.NEXT_PUBLIC_GA_ID },
};
