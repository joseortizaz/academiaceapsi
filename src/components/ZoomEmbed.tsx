import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getMeetingSdkSignature } from "@/lib/zoom.functions";
import { Button } from "@/components/ui/button";
import { ExternalLink, Loader2, Maximize } from "lucide-react";
import { toast } from "sonner";

type SigResult = Awaited<ReturnType<ReturnType<typeof useServerFn<typeof getMeetingSdkSignature>>>>;
type State = "loading" | "choose" | "joining" | "in-meeting" | "fallback";

// Alto (px) que la UI del SDK dibuja además del viewSize: barra superior +
// franja de miniaturas + barra de controles inferior.
const SDK_CHROME_RESERVED = 80;

// El SDK 6.10.0 calcula el alto final como max(viewSizes.height,
// altoNatural * viewSizes.width / anchoNatural): el alto depende del ancho.
// Por eso el ANCHO se deriva del ALTO disponible (16:9).
function computeViewSizes(frameW: number, frameH: number): { vw: number; vh: number } {
  const availH = Math.max(300, frameH - SDK_CHROME_RESERVED);
  const vh = Math.min(810, Math.floor(availH));
  const vw = Math.max(640, Math.min(1440, Math.floor(frameW), Math.floor((vh * 16) / 9)));
  return { vw, vh };
}

// El Meeting SDK de Zoom depende de React 18 vía globals (window.React, ReactDOM,
// Redux, ReduxThunk y, desde la 6.x, ReactRedux). Este proyecto usa React 19, que
// removió el interno `ReactCurrentOwner` que el SDK necesita, por eso hay que cargar
// React 18 desde CDN y exponerlo como global ANTES de importar el SDK.
// OJO: Zoom aplica cada trimestre una versión mínima del SDK; si las clases empiezan
// a fallar con JOIN_MEETING_FAILED código 3000 ("versión ya no compatible"),
// sube ZOOM_SDK_VERSION a la más reciente.
const ZOOM_SDK_VERSION = "6.10.0";
const CDN_SCRIPTS = [
  { global: "React", url: `https://source.zoom.us/${ZOOM_SDK_VERSION}/lib/vendor/react.min.js` },
  { global: "ReactDOM", url: `https://source.zoom.us/${ZOOM_SDK_VERSION}/lib/vendor/react-dom.min.js` },
  { global: "Redux", url: `https://source.zoom.us/${ZOOM_SDK_VERSION}/lib/vendor/redux.min.js` },
  { global: "ReduxThunk", url: `https://source.zoom.us/${ZOOM_SDK_VERSION}/lib/vendor/redux-thunk.min.js` },
  { global: "ReactRedux", url: `https://source.zoom.us/${ZOOM_SDK_VERSION}/lib/vendor/react-redux.min.js` },
  { global: "lodash", url: `https://source.zoom.us/${ZOOM_SDK_VERSION}/lib/vendor/lodash.min.js` },
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-zoom-dep="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") return resolve();
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error(`No se pudo cargar ${src}`)));
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.dataset.zoomDep = src;
    s.onload = () => { s.dataset.loaded = "true"; resolve(); };
    s.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.head.appendChild(s);
  });
}

async function ensureZoomGlobals(): Promise<void> {
  // Cargar dependencias secuencialmente para respetar el orden (React antes de ReactDOM, etc.).
  for (const dep of CDN_SCRIPTS) {
    if (!(window as unknown as Record<string, unknown>)[dep.global]) {
      await loadScript(dep.url);
    }
  }
}

async function loadZoomEmbedded(): Promise<{
  createClient: () => {
    init: (opts: unknown) => Promise<void>;
    join: (opts: unknown) => Promise<void>;
    leave: () => Promise<void>;
  };
  destroyClient: () => void;
}> {
  await ensureZoomGlobals();
  const w = window as unknown as { ZoomMtgEmbedded?: unknown };
  if (!w.ZoomMtgEmbedded) {
    await loadScript(`https://source.zoom.us/${ZOOM_SDK_VERSION}/zoom-meeting-embedded-${ZOOM_SDK_VERSION}.min.js`);
  }
  const ZoomMtgEmbedded = w.ZoomMtgEmbedded as {
    createClient: () => never;
    destroyClient: () => void;
  } | undefined;
  if (!ZoomMtgEmbedded) throw new Error("No se pudo inicializar el SDK de Zoom.");
  return ZoomMtgEmbedded as never;
}

export function ZoomEmbed({ meetingRowId }: { meetingRowId: string }) {
  const sigFn = useServerFn(getMeetingSdkSignature);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const clientRef = useRef<unknown>(null);
  const [info, setInfo] = useState<SigResult | null>(null);
  const [state, setState] = useState<State>("loading");
  const [error, setError] = useState<string | null>(null);
  const [frameHeight, setFrameHeight] = useState<number>(600);
  const [frameWidth, setFrameWidth] = useState<number>(0);
  const [viewWidth, setViewWidth] = useState<number | null>(null);
  const [fitScale, setFitScale] = useState(1);
  const fitScaleRef = useRef(1);
  const embedGoRef = useRef<(() => void) | null>(null);

  // Ajusta el alto del marco al espacio visible de la ventana para que la
  // página no se desplace y la vista de pantalla compartida use todo ese espacio.
  useEffect(() => {
    const compute = () => {
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const h = document.fullscreenElement
        ? window.innerHeight
        : Math.max(420, Math.floor(window.innerHeight - (rect.top + window.scrollY) - 16));
      setFrameHeight(h);
      setFrameWidth(Math.floor(el.clientWidth));
    };
    const raf = requestAnimationFrame(compute);
    window.addEventListener("resize", compute);
    window.addEventListener("orientationchange", compute);
    document.addEventListener("fullscreenchange", compute);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", compute);
      window.removeEventListener("orientationchange", compute);
      document.removeEventListener("fullscreenchange", compute);
    };
    // Se re-ejecuta al salir de "choose" para medir el marco recién montado.
  }, [state === "choose"]);

  // Ajuste de seguridad: si la UI del SDK aún excede el marco, la escala hacia
  // abajo (mín. 0.5) para que los controles inferiores queden visibles.
  useEffect(() => {
    if (state !== "in-meeting") return;
    const fit = () => {
      const root = containerRef.current;
      const frame = frameRef.current;
      if (!root || !frame) return;
      const current = fitScaleRef.current || 1;
      const rootTop = root.getBoundingClientRect().top;
      let maxBottom = 0;
      const walk = (el: Element, depth: number) => {
        if (depth > 3) return;
        for (const child of Array.from(el.children)) {
          if (getComputedStyle(child).position === "fixed") continue;
          const r = child.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            maxBottom = Math.max(maxBottom, (r.bottom - rootTop) / current);
          }
          walk(child, depth + 1);
        }
      };
      walk(root, 1);
      const contentH = maxBottom;
      if (!contentH) return;
      const s = Math.min(1, Math.max(0.5, frame.clientHeight / contentH));
      if (Math.abs(s - current) > 0.01) {
        fitScaleRef.current = s;
        setFitScale(s);
      }
    };
    const t1 = window.setTimeout(fit, 800);
    const t2 = window.setTimeout(fit, 2500);
    window.addEventListener("resize", fit);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", fit);
    };
  }, [state]);

  // Re-aplica los tamaños de vista al SDK cuando cambia el marco (resize o
  // pantalla completa), con debounce de 300 ms.
  useEffect(() => {
    if (state !== "in-meeting") return;
    const t = window.setTimeout(() => {
      const frame = frameRef.current;
      if (!frame) return;
      const { vw, vh } = computeViewSizes(frame.clientWidth, frame.clientHeight);
      try {
        (clientRef.current as { updateVideoOptions?: (o: unknown) => void } | null)?.updateVideoOptions?.({
          viewSizes: {
            default: { width: vw, height: vh },
            ribbon: { width: Math.min(300, Math.floor(vw * 0.25)), height: vh },
          },
        });
      } catch (e) {
        console.warn("[Zoom] updateVideoOptions falló:", e);
      }
      setViewWidth(vw);
      fitScaleRef.current = 1;
      setFitScale(1);
    }, 300);
    return () => window.clearTimeout(t);
  }, [frameHeight, frameWidth, state]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void frameRef.current?.requestFullscreen?.();
    }
  };

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const sig = await sigFn({ data: { meetingRowId } });
        if (cancelled) return;
        setInfo(sig);
        if (sig.role === 1) {
          // Anfitrión: elige primero entre la app de Zoom o la vista embebida.
          setState("choose");
          await new Promise<void>((resolve) => {
            embedGoRef.current = resolve;
          });
          if (cancelled) return;
        }
        setState("joining");

        // Cargar el SDK vía CDN con su propio React 18 aislado en window.*
        const ZoomMtgEmbedded = await loadZoomEmbedded();
        if (cancelled) return;

        // Wait for the container to be mounted (it renders alongside the loader).
        const root = await waitForRef(containerRef);
        if (cancelled || !root) return;

        const client = ZoomMtgEmbedded.createClient();
        clientRef.current = client;

        const rect = root.getBoundingClientRect();
        const frameH = rect.height || frameRef.current?.clientHeight || 600;
        const { vw, vh } = computeViewSizes(rect.width, frameH);
        setViewWidth(vw);

        await client.init({
          zoomAppRoot: root,
          language: "es-ES",
          leaveOnPageUnload: true,
          customize: {
            video: {
              isResizable: true,
              viewSizes: {
                default: { width: vw, height: vh },
                ribbon: { width: Math.min(300, Math.floor(vw * 0.25)), height: vh },
              },
              // Evita la vista de galería por defecto: su algoritmo de cuadrícula
              // genera un canvas con alto interno incorrecto (p. ej. 1646px) que
              // tapa la barra de controles. "speaker" es init-only en el SDK.
              defaultViewType: "speaker",
            },
          },
        });
        if (cancelled) return;

        await client.join({
          signature: sig.signature,
          sdkKey: sig.sdkKey,
          meetingNumber: Number(sig.meetingNumber),
          password: sig.password,
          userName: sig.userName || "Participante",
          userEmail: sig.userEmail || undefined,
          // Requerido por Zoom (desde el 2 de marzo de 2026) para que un usuario no
          // logueado en Zoom pueda actuar como anfitrión (role 1) de una reunión
          // programada. Los asistentes (role 0) se unen de forma anónima sin esto.
          zak: sig.zak || undefined,
        });
        if (cancelled) return;
        setState("in-meeting");
      } catch (e) {
        if (cancelled) return;
        // Log el objeto crudo para poder diagnosticar en consola: Zoom incluye
        // `type`, `reason`, `errorCode` y a veces `method` que aclaran la causa
        // real de un JOIN_MEETING_FAILED (SDK Key de otra cuenta, ZAK inválido,
        // meeting inexistente, app no activada, etc.).
        console.error("[Zoom] Fallo al iniciar reunión embebida:", e, {
          meetingRowId,
          info,
        });
        const msg = stringifyZoomError(e);
        setError(msg);
        setState("fallback");
        toast.error("No se pudo iniciar la reunión embebida", { description: msg });
      }
    })();

    return () => {
      cancelled = true;
      (async () => {
        try {
          const client = clientRef.current as { leave?: () => Promise<void> } | null;
          if (client && typeof client.leave === "function") await client.leave();
          const w = window as unknown as { ZoomMtgEmbedded?: { destroyClient: () => void } };
          w.ZoomMtgEmbedded?.destroyClient();
        } catch {
          // ignore teardown errors
        }
      })();
    };
  }, [meetingRowId, sigFn]);

  if (state === "fallback") {
    const primary = info && info.role === 1 && info.startUrl ? info.startUrl : info?.joinUrl;
    return (
      <div className="space-y-3 rounded-lg border border-amber-500/40 bg-amber-500/5 p-4 text-sm">
        <div>
          <p className="font-medium text-amber-800">No se pudo cargar la reunión dentro de la plataforma.</p>
          {error && <p className="mt-1 text-xs text-amber-800/80">{error}</p>}
          <p className="mt-2 text-xs text-muted-foreground">
            Puedes abrirla en el cliente web de Zoom mientras tanto.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {primary && (
            <Button asChild>
              <a href={primary} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                {info?.role === 1 ? "Iniciar en Zoom" : "Unirse en Zoom"}
              </a>
            </Button>
          )}
          <Button variant="outline" onClick={() => location.reload()}>Reintentar</Button>
        </div>
      </div>
    );
  }

  if (state === "choose" && info) {
    const hostUrl = info.zak
      ? `https://zoom.us/s/${info.meetingNumber}?zak=${info.zak}`
      : info.startUrl || info.joinUrl;
    return (
      <div className="space-y-2">
        <div>
          <h2 className="text-lg font-semibold">{info.titulo}</h2>
          <p className="text-xs text-muted-foreground">ID {info.meetingNumber} · Anfitrión</p>
        </div>
        <div className="mx-auto max-w-xl space-y-5 rounded-lg border bg-card p-6 text-sm">
          <div>
            <h3 className="text-xl font-semibold">¿Cómo quieres dar la clase?</h3>
            <p className="mt-1 text-muted-foreground">{info.titulo}</p>
          </div>
          <div className="space-y-2">
            <Button
              size="lg"
              className="w-full"
              disabled={!hostUrl}
              onClick={() => hostUrl && window.open(hostUrl, "_blank", "noopener,noreferrer")}
            >
              <ExternalLink className="mr-2 h-4 w-4" /> Iniciar en Zoom (recomendado)
            </Button>
            <p className="text-xs text-muted-foreground">
              Se abre en la aplicación de Zoom de tu computador. Permite compartir pantalla, ver a los
              participantes y cambiar las diapositivas con la presentación en pantalla completa. Los alumnos
              entran desde la plataforma como siempre. Si tu navegador pregunta, permite abrir Zoom Workplace.
            </p>
          </div>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                embedGoRef.current?.();
                embedGoRef.current = null;
              }}
            >
              Entrar dentro de la plataforma
            </Button>
            <p className="text-xs text-muted-foreground">
              Vista embebida: al compartir pantalla solo verás una miniatura de lo compartido.
            </p>
          </div>
          {hostUrl && (
            <Button
              variant="link"
              size="sm"
              className="h-auto p-0 text-xs"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(hostUrl);
                  toast.success("Enlace copiado");
                } catch {
                  toast.error("No se pudo copiar el enlace");
                }
              }}
            >
              Copiar enlace de anfitrión
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {info && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold">{info.titulo}</h2>
            <p className="text-xs text-muted-foreground">
              ID {info.meetingNumber}
              {info.role === 1 && " · Anfitrión"}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={toggleFullscreen}>
              <Maximize className="mr-1 h-3 w-3" /> Pantalla completa
            </Button>
            {info.joinUrl && (
              <Button variant="ghost" size="sm" asChild>
                <a href={info.role === 1 && info.startUrl ? info.startUrl : info.joinUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1 h-3 w-3" /> Abrir en Zoom
                </a>
              </Button>
            )}
          </div>
        </div>
      )}
      <div ref={frameRef} className="relative w-full overflow-hidden rounded-lg border bg-black" style={{ height: frameHeight }}>
        <div
          ref={containerRef}
          id="zoom-meeting-root"
          className="h-full"
          style={{
            width: viewWidth ? `${viewWidth}px` : "100%",
            height: "100%",
            margin: "0 auto",
            // Red de seguridad: solo escala si la UI aún excede el marco.
            transform: fitScale < 1 ? `scale(${fitScale})` : undefined,
            transformOrigin: "top center",
          }}
        />
        {state !== "in-meeting" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm text-white">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {state === "loading" ? "Preparando reunión…" : "Conectando a Zoom…"}
          </div>
        )}
      </div>
    </div>
  );
}

// El SDK de Zoom suele rechazar sus promesas con un objeto plano
// (p. ej. { type: "JOIN_MEETING_FAILED", reason: "...", errorCode: 200 })
// en vez de un Error real. `String(e)` en ese caso da "[object Object]",
// que es lo que se veía en el toast. Esto arma un mensaje legible.
function stringifyZoomError(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (e && typeof e === "object") {
    const obj = e as Record<string, unknown>;
    const parts = [obj.type, obj.reason, obj.errorCode != null ? `código ${obj.errorCode}` : null]
      .filter(Boolean)
      .join(" — ");
    if (parts) return parts;
    try {
      return JSON.stringify(obj);
    } catch {
      // fall through
    }
  }
  return String(e);
}

async function waitForRef<T>(ref: React.MutableRefObject<T | null>, timeoutMs = 5000): Promise<T | null> {
  const start = Date.now();
  while (!ref.current) {
    if (Date.now() - start > timeoutMs) return null;
    await new Promise((r) => setTimeout(r, 30));
  }
  return ref.current;
}
