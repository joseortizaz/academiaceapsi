import { jsPDF } from "jspdf";
import html2canvas from "html2canvas-pro";

/**
 * Web Share API con archivos solo tiene sentido en móvil/táctil: allí es la forma
 * fiable de guardar o compartir el PDF. En escritorio (Chrome/Edge en Windows,
 * Safari en macOS) también está disponible, pero el usuario espera una descarga
 * directa de archivo, no la hoja "compartir" del sistema operativo.
 */
function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const coarsePointer =
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(pointer: coarse)").matches
      : false;
  return uaMobile || coarsePointer;
}

/**
 * Captura el nodo del certificado (CertificateTemplate) y genera un PDF A4 horizontal
 * de alta resolución. El nodo debe estar montado en el DOM sin ningún ancestro con
 * `transform: scale()` (html2canvas mide mal en ese caso): se renderiza a tamaño real
 * y se saca del viewport con position fixed + left negativo, nunca con display:none.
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
  const mobile = isMobileDevice();

  // Web Share API: solo en móvil/táctil. En escritorio el usuario espera una
  // descarga directa de archivo, no la hoja de "compartir" del sistema operativo.
  if (mobile) {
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
  }

  // Descarga clásica por <a download>: camino principal en escritorio, fallback en móvil.
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();

  // Solo en móvil: además abre el PDF en el visor nativo (red de seguridad para Safari/iOS).
  if (mobile) {
    window.open(blobUrl, "_blank");
  }
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
}

export function buildVerifyUrl(code: string) {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/verify/${code}`;
  }
  return `/verify/${code}`;
}
