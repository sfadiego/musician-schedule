import { createContext, useContext } from "react";
import type { useEventForm } from "../../hooks/use-event-form";

export const EventFormContext = createContext<ReturnType<typeof useEventForm> | null>(null);

/** El formulario de alta, desde cualquiera de sus secciones. */
export function useForm() {
  const form = useContext(EventFormContext);
  if (!form) throw new Error("Falta el formulario de alta");
  return form;
}
