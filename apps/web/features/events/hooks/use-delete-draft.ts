"use client";

import { useState } from "react";
import { deleteDraft } from "../api";

type Step = "choose" | "confirm" | "simulated";

/** Pasos para eliminar un borrador: elegir, confirmar y avisar el resultado. */
export function useDeleteDraft(id: string) {
  const [step, setStep] = useState<Step>("choose");
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function reset() {
    setStep("choose");
    setFailure(null);
  }

  async function confirm() {
    setPending(true);
    setFailure(null);
    try {
      await deleteDraft(id);
      setStep("simulated");
    } catch {
      setFailure("No pudimos eliminar el borrador. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return { step, failure, pending, ask: () => setStep("confirm"), back: reset, reset, confirm };
}
