"use client";

import { normalizeText } from "@ensamble/shared";
import { useId, useState } from "react";
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, useComboboxAnchor } from "@/components/ui/forms/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";

export type MultiSelectOption<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  label: string;
  /** Lo que se puede elegir. Con `onQueryChange`, ya filtrado por quien la usa. */
  options: MultiSelectOption<T>[];
  value: T[];
  onChange: (value: T[]) => void;
  /** Para buscar fuera (p. ej. en un servidor). Sin él, se filtra aquí por el texto de cada opción. */
  onQueryChange?: (query: string) => void;
  /** Contenido propio de cada elegido; si no, su texto. */
  renderChip?: (value: T, label: string) => React.ReactNode;
  name?: string;
  placeholder?: string;
  error?: string;
  /** Avisos o ayuda bajo el campo. */
  children?: React.ReactNode;
};

/** Elegir varios de una lista, con buscador. No conoce el negocio: todo llega por props. */
export function MultiSelect<T extends string>({ label, options, value, onChange, onQueryChange, renderChip, name, placeholder, error, children }: Props<T>) {
  const id = useId();
  const anchor = useComboboxAnchor();
  const [query, setQuery] = useState("");

  const shown = onQueryChange ? options : options.filter((option) => normalizeText(option.label).includes(normalizeText(query)));
  // Un elegido puede no estar en lo que se muestra: entonces su texto es su valor
  const asOption = (item: T): MultiSelectOption<T> => options.find((option) => option.value === item) ?? { value: item, label: item };

  function search(next: string) {
    setQuery(next);
    onQueryChange?.(next);
  }

  function change(selected: MultiSelectOption<T>[], details: { reason: string; cancel: () => void; allowPropagation: () => void }) {
    // Con la lista cerrada, Escape borraría todo lo elegido: no se borra y sigue hacia la ventana
    if (details.reason === "escape-key") {
      details.cancel();
      details.allowPropagation();
      return;
    }
    onChange(selected.map((option) => option.value));
    search("");
  }

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Combobox
        multiple
        items={shown}
        filter={null}
        value={value.map(asOption)}
        inputValue={query}
        onInputValueChange={search}
        onValueChange={change}
        itemToStringLabel={(option: MultiSelectOption<T>) => option.label}
        isItemEqualToValue={(a: MultiSelectOption<T>, b: MultiSelectOption<T>) => a.value === b.value}
      >
        <ComboboxChips ref={anchor} className="min-h-11">
          {value.map((item) => {
            const { label: text } = asOption(item);
            return (
              <ComboboxChip key={item} aria-label={text} removeLabel={`Quitar ${text}`}>
                {renderChip ? renderChip(item, text) : text}
              </ComboboxChip>
            );
          })}
          <ComboboxChipsInput id={id} name={name} placeholder={value.length ? "" : placeholder} autoComplete="off" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>Sin resultados</ComboboxEmpty>
          <ComboboxList>
            {(option: MultiSelectOption<T>) => (
              <ComboboxItem key={option.value} value={option}>
                {option.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldError id={`${id}-error`}>{error}</FieldError>
      {children}
    </Field>
  );
}
