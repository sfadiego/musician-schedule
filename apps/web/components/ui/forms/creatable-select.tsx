"use client";

import { isSameName, normalizeText } from "@ensamble/shared";
import { useId, useState } from "react";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/forms/combobox";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { keptOnEscape } from "@/lib/keep-on-escape";

type Props = {
  id?: string;
  label: string;
  options: string[];
  /** Cadena vacía si no hay nada elegido */
  value: string;
  onChange: (value: string) => void;
  /** Se eligió agregar un texto que no estaba en la lista */
  onAdd: (option: string) => void;
  /** Opción que siempre aparece al final */
  fallback: string;
  placeholder?: string;
};

/** Elegir uno de una lista con buscador, o agregar lo escrito. No conoce el negocio: todo llega por props. */
export function CreatableSelect({ id, label, options, value, onChange, onAdd, fallback, placeholder }: Props) {
  const ownId = useId();
  const inputId = id ?? ownId;
  // `null` mientras no se escribe: se ve lo elegido y la lista sale completa
  const [query, setQuery] = useState<string | null>(null);

  const typed = query?.trim() ?? "";
  const known = [...options, fallback];
  const addable = typed !== "" && !known.some((option) => isSameName(option, typed));
  const matches = options.filter((option) => !isSameName(option, fallback) && normalizeText(option).includes(normalizeText(typed)));
  const items = [...matches, ...(addable ? [typed] : []), fallback];

  function choose(option: string | null, details: { reason: string; cancel: () => void; allowPropagation: () => void }) {
    if (keptOnEscape(details) || option === null) return;
    if (addable && option === typed) onAdd(option);
    onChange(option);
    setQuery(null);
  }

  return (
    <Field>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <Combobox
        items={items}
        filter={null}
        value={value || null}
        inputValue={query ?? value}
        onInputValueChange={(text, details) => {
          if (details.reason !== "input-change") return;
          setQuery(text);
          // Borrar el texto quita lo elegido
          if (!text) onChange("");
        }}
        onOpenChange={(open) => !open && setQuery(null)}
        onValueChange={choose}
      >
        <ComboboxInput id={inputId} placeholder={placeholder} autoComplete="off" className="h-11 w-full" />
        <ComboboxContent>
          <ComboboxList>
            {(option: string) => (
              <ComboboxItem key={option} value={option}>
                {addable && option === typed ? `+ Agregar «${option}»` : option}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
