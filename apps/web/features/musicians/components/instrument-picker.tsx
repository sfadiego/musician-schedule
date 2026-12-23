"use client";

import { useCallback, useId, useState } from "react";
import { StarIcon } from "lucide-react";
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxItem, ComboboxList, useComboboxAnchor } from "@/components/ui/forms/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";
import { useAsyncResult } from "@/hooks/use-async-result";
import { addInstrument, searchInstruments } from "../api";

type Option = { value: string; label: string };

const asOption = (name: string): Option => ({ value: name, label: name });

type Props = { label?: string; value: string[]; onChange: (instruments: string[]) => void; error?: string };

/** El primer instrumento de la lista es el principal (spec 001, CA-10). */
export function InstrumentPicker({ label = "Instrumentos", value, onChange, error }: Props) {
  const id = useId();
  const anchor = useComboboxAnchor();
  const [query, setQuery] = useState("");

  const search = useCallback(() => searchInstruments(query), [query]);
  const { data, failed } = useAsyncResult(search);
  const found = (!failed && data) || [];

  const newName = query.trim();
  // Solo se ofrece agregar cuando no hay coincidencias: así no se duplica un instrumento por una letra de más
  const canAdd = newName !== "" && found.length === 0;
  const options: Option[] = [
    ...found.map(asOption),
    ...(canAdd ? [{ value: newName, label: `Agregar “${newName}”` }] : []),
  ];

  function change(selected: Option[], details: { reason: string; cancel: () => void }) {
    // Con la lista cerrada, Escape borraría todo lo elegido
    if (details.reason === "escape-key") return details.cancel();
    const names = selected.map((option) => option.value);
    const added = names.find((name) => !value.includes(name) && !found.includes(name));
    // Si no se puede guardar en el catálogo, la persona conserva su instrumento
    if (added) void addInstrument(added).catch(() => {});
    onChange(names);
    setQuery("");
  }

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Combobox
        multiple
        items={options}
        filter={null}
        value={value.map(asOption)}
        inputValue={query}
        onInputValueChange={setQuery}
        onValueChange={change}
        itemToStringLabel={(option: Option) => option.value}
        isItemEqualToValue={(a: Option, b: Option) => a.value === b.value}
      >
        <ComboboxChips ref={anchor} className="min-h-11">
          {value.map((name, index) => (
            <ComboboxChip key={name} aria-label={name} removeLabel={`Quitar ${name}`}>
              <button
                type="button"
                onClick={() => onChange([name, ...value.filter((item) => item !== name)])}
                aria-label={index === 0 ? `${name}, instrumento principal` : `Hacer principal ${name}`}
                className="-my-3.5 flex items-center gap-1 rounded-sm py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <StarIcon className={index === 0 ? "size-3 fill-current" : "size-3 opacity-40"} aria-hidden="true" />
                {name}
              </button>
            </ComboboxChip>
          ))}
          <ComboboxChipsInput id={id} name="instruments" placeholder={value.length ? "" : "Escribe para buscar…"} autoComplete="off" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxList>
            {(option: Option) => (
              <ComboboxItem key={option.value} value={option}>
                {option.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldError id={`${id}-error`}>{error}</FieldError>
      {failed && (
        <p role="status" className="text-sm text-muted-foreground">
          No pudimos buscar. Puedes escribir tu instrumento y agregarlo.
        </p>
      )}
      {value.length > 1 && <p className="text-xs text-muted-foreground">La estrella marca tu instrumento principal.</p>}
    </Field>
  );
}
