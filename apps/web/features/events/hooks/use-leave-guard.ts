import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/** El destino si el clic es en un enlace de la app que saca de esta pantalla en la misma pestaña */
function leavingHref(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!(link instanceof HTMLAnchorElement) || link.target === "_blank" || link.hasAttribute("download")) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname + url.search === location.pathname + location.search) return;
  return url.pathname + url.search;
}

/**
 * Con cambios sin guardar, pregunta antes de salir: el navegador al cerrar o recargar, y `pendingHref`
 * al tocar un enlace de la app. El botón "Atrás" no se puede detener.
 */
export function useLeaveGuard(dirty: boolean) {
  const router = useRouter();
  const [pendingHref, setPendingHref] = useState<string>();

  useEffect(() => {
    if (!dirty) return;
    const beforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const click = (event: MouseEvent) => {
      const href = leavingHref(event);
      if (!href) return;
      // En la captura, antes de que Next.js navegue
      event.preventDefault();
      event.stopPropagation();
      setPendingHref(href);
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", click, true);
    };
  }, [dirty]);

  return {
    pendingHref,
    stay: () => setPendingHref(undefined),
    leave: () => {
      setPendingHref(undefined);
      if (pendingHref) router.push(pendingHref);
    },
  };
}
