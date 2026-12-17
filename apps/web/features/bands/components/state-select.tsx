"use client";

import { useId } from "react";
import { STATES, stateName, type StateName } from "@ensamble/shared";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";

export function StateSelect({ value, onChange }: { value?: StateName; onChange: (value?: StateName) => void }) {
  const id = useId();
  return (
    <Field>
      <FieldLabel htmlFor={id}>Estado (opcional)</FieldLabel>
      <NativeSelect
        id={id}
        className="w-full"
        value={value ?? ""}
        onChange={(event) => onChange(stateName.safeParse(event.target.value).data)}
      >
        <NativeSelectOption value="">Sin especificar</NativeSelectOption>
        {STATES.map((name) => (
          <NativeSelectOption key={name} value={name}>
            {name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Field>
  );
}
