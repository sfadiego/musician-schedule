"use client";

import { Button } from "@/components/ui/actions/button";
import { MessageScreen } from "./message-screen";

/** Mensaje fijo: el texto del error no se muestra para no exponer detalles del servidor. */
export function ErrorScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <>
      <title>Algo salió mal · Ensamble</title>
      <MessageScreen heading="h1" title="Algo salió mal" description="No pudimos mostrar esta pantalla. Inténtalo de nuevo.">
        <Button type="button" className="w-full" onClick={onRetry}>
          Intentar de nuevo
        </Button>
      </MessageScreen>
    </>
  );
}
