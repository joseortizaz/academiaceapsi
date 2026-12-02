import { jsPDF } from "jspdf";
import html2canvas from "html2canvas-pro";

/**
 * Captura el nodo del certificado (CertificateTemplate) y genera un PDF A4 horizontal
 * de alta resolución. El nodo debe estar montado en el DOM (puede estar fuera de pantalla).
 */
export async function exportCertificateNodeToPDF(node: HTMLElement, fileName: string) {
  const canvas = await html2canvas(node, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
  });
  const imgData = canvas.toDataURL("image/jpeg", 0.95);
  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const w = pdf.internal.pageSize.getWidth();
  const h = pdf.internal.pageSize.getHeight();
  pdf.addImage(imgData, "JPEG", 0, 0, w, h, undefined, "FAST");

  const blob = pdf.output("blob");

  // 1) Web Share API con archivos: lo más confiable en móvil (hoja nativa "Guardar/Compartir").
  const nav = typeof navigator !== "undefined" ? (navigator as any) : null;
  if (nav && typeof nav.canShare === "function" && typeof nav.share === "function") {
    try {
      const file = new File([blob], fileName, { type: "application/pdf" });
      if (nav.canShare({ files: [file] })) {
        await nav.share({ files: [file], title: fileName });
        return;
      }
    } catch (err) {
      // El usuario canceló la hoja de compartir: no es un error.
      if ((err as DOMException)?.name === "AbortError") return;
      // Otro error: seguir con el fallback.
    }
  }

  // 2) Descarga clásica por <a download> (desktop, Android Chrome).
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();

  // 3) Abre también el PDF en el visor nativo (Safari/iOS y navegadores que ignoran download).
  window.open(blobUrl, "_blank");
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
}

export function buildVerifyUrl(code: string) {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/verify/${code}`;
  }
  return `/verify/${code}`;
}
