"use client";

import { useState } from "react";
import { CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/actions/button";

/** Copia un texto y avisa si se pudo. El aviso se quita al cambiar el texto. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [result, setResult] = useState<{ text: string; ok: boolean }>();
  const current = result?.text === text ? result : undefined;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ text, ok: true });
    } catch {
      setResult({ text, ok: false });
    }
  }

  return (
    <span className="flex items-center gap-1">
      <span role="status" className={current?.ok === false ? "text-xs font-semibold text-destructive" : "text-xs font-semibold text-success"}>
        {current && (current.ok ? "Copiado" : "No se pudo copiar")}
      </span>
      <Button type="button" variant="ghost" size="icon" aria-label={label} title={label} disabled={!text} onClick={() => void copy()}>
        <CopyIcon />
      </Button>
    </span>
  );
}
