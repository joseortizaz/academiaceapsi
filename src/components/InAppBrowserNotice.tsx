import { useEffect, useState } from "react";
import { isInAppBrowser } from "@/lib/in-app-browser";

/** Aviso para quien abrió el portal desde el navegador interno de una app. Solo se muestra en el cliente. */
export function InAppBrowserNotice({ className = "" }: { className?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(isInAppBrowser()), []);
  if (!show) return null;
  return (
    <p role="note" className={`rounded-md border border-amber-300 bg-amber-50 p-3 text-left text-xs text-amber-900 ${className}`}>
      Si abriste este enlace desde WhatsApp o Instagram, toca el menú (⋮ o •••) y elige "Abrir en el navegador" antes de descargar tu certificado — desde el navegador de la app no siempre es posible guardar el archivo.
    </p>
  );
}
