import { useState } from "react";
import { isSettingsComplete, type BandSettings } from "@ensamble/shared";
import { saveBandSection } from "../api";
import type { SaveSection } from "../save-section";

/** Lo último guardado de la agrupación y si acaba de quedar completa (reglas 2.9). */
export function useBandEditor(bandId: string, initial: BandSettings) {
  const [state, setState] = useState({ saved: initial, becameComplete: false });

  const save: SaveSection = async (section, value) => {
    await saveBandSection(bandId, section, value);
    setState((current) => {
      const saved = { ...current.saved, [section]: value };
      return { saved, becameComplete: current.becameComplete || (!isSettingsComplete(current.saved) && isSettingsComplete(saved)) };
    });
  };

  return { saved: state.saved, justCompleted: state.becameComplete && isSettingsComplete(state.saved), save };
}
