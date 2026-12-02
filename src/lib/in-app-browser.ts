/** Detecta navegadores embebidos (WhatsApp, Instagram, Facebook, TikTok), donde descargar archivos no es confiable. */
export function isInAppBrowser(userAgent?: string): boolean {
  const ua = userAgent ?? (typeof navigator !== "undefined" ? navigator.userAgent : "");
  return /FBAN|FBAV|Instagram|WhatsApp|musical_ly|TikTok/i.test(ua);
}
