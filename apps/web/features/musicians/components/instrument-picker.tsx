"use client";

import { useCallback, useState } from "react";
import { StarIcon } from "lucide-react";
import { MultiSelect } from "@/components/ui/forms/multi-select";
import { useAsyncResult } from "@/hooks/use-async-result";
import { addInstrument, searchInstruments } from "../api";

type Props = { label?: string; value: string[]; onChange: (instruments: string[]) => void; error?: string };

/** El primer instrumento de la lista es el principal (spec 001, CA-10). */
export function InstrumentPicker({ label = "Instrumentos", value, onChange, error }: Props) {
  const [query, setQuery] = useState("");

  const search = useCallback(() => searchInstruments(query), [query]);
  const { data, failed } = useAsyncResult(search);
  const found = (!failed && data) || [];

  const newName = query.trim();
  // Solo se ofrece agregar cuando no hay coincidencias: así no se duplica un instrumento por una letra de más
  const canAdd = newName !== "" && found.length === 0;
  const options = [...found.map((name) => ({ value: name, label: name })), ...(canAdd ? [{ value: newName, label: `Agregar “${newName}”` }] : [])];

  function change(names: string[]) {
    const added = names.find((name) => !value.includes(name) && !found.includes(name));
    // Si no se puede guardar en el catálogo, la persona conserva su instrumento
    if (added) void addInstrument(added).catch(() => {});
    onChange(names);
  }

  return (
    <MultiSelect
      label={label}
      name="instruments"
      placeholder="Escribe para buscar…"
      options={options}
      value={value}
      onChange={change}
      onQueryChange={setQuery}
      error={error}
      renderChip={(name) => (
        <button
          type="button"
          onClick={() => onChange([name, ...value.filter((item) => item !== name)])}
          aria-label={name === value[0] ? `${name}, instrumento principal` : `Hacer principal ${name}`}
          className="-my-3.5 flex items-center gap-1 rounded-sm py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <StarIcon className={name === value[0] ? "size-3 fill-current" : "size-3 opacity-40"} aria-hidden="true" />
          {name}
        </button>
      )}
    >
      {failed && (
        <p role="status" className="text-sm text-muted-foreground">
          No pudimos buscar. Puedes escribir tu instrumento y agregarlo.
        </p>
      )}
      {value.length > 1 && <p className="text-xs text-muted-foreground">La estrella marca tu instrumento principal.</p>}
    </MultiSelect>
  );
}
