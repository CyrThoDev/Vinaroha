// Recadre l'image Sanity "hero" de la page (déjà hébergée sur le CDN) aux dimensions attendues
// par Open Graph / Twitter Card, via les paramètres de transformation d'URL du CDN Sanity.
// Retombe sur l'image générique du site si la page n'a pas (encore) d'image hero dans le Studio.
const FALLBACK_URL = '/og-image.webp'
const FALLBACK_ALT = "Vin'Aroha - Cave à vins, Mimizan"

export function ogImageFromSanity(url?: string | null, alt: string = FALLBACK_ALT): { url: string; width: number; height: number; alt: string }[] {
  const finalUrl = url ? `${url}?w=1200&h=630&fit=crop&auto=format` : FALLBACK_URL
  return [{ url: finalUrl, width: 1200, height: 630, alt }]
}
