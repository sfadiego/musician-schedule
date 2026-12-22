"use client";

import { useState } from "react";
import { deleteDraftStep, type DeleteDraftStep } from "@ensamble/shared";
import { deleteDraft } from "../api";

/** Pasos para eliminar un borrador: elegir, confirmar y avisar el resultado. */
export function useDeleteDraft(id: string) {
  const [step, setStep] = useState<DeleteDraftStep>(deleteDraftStep.enum.choose);
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function reset() {
    setStep(deleteDraftStep.enum.choose);
    setFailure(null);
  }

  async function confirm() {
    setPending(true);
    setFailure(null);
    try {
      await deleteDraft(id);
      setStep(deleteDraftStep.enum.simulated);
    } catch {
      setFailure("No pudimos eliminar el borrador. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return { step, failure, pending, ask: () => setStep(deleteDraftStep.enum.confirm), back: reset, reset, confirm };
}
