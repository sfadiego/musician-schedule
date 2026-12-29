"use client";

import { bandFormat } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { CreatableSelect } from "@/components/ui/forms/creatable-select";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { TextField } from "@/components/ui/forms/text-field";
import { formatLabels } from "@/features/bands/format-labels";
import { useForm } from "./event-form-context";

export function ScheduleSection() {
  const { draft, update, errors, today, settings, lineups, eventTypes, addedType } = useForm();

  return (
    <SettingsSection id="horario" title="Fecha, lugar y horario">
      <div className="grid grid-cols-2 items-start gap-3">
        <TextField id="event-date" label="Fecha" type="date" min={today} value={draft.date} onChange={(event) => update({ date: event.target.value })} error={errors.date} />
        <CreatableSelect id="event-type" label="Tipo de evento (opcional)" placeholder="Evento" options={eventTypes} fallback="Otro" value={draft.type} onChange={(type) => update({ type })} onAdd={addedType} />
        <TextField id="event-arrival" label="Hora de llegada" type="time" value={draft.arrival} onChange={(event) => update({ arrival: event.target.value })} />
        <TextField id="event-start" label="Hora de inicio" type="time" value={draft.start} onChange={(event) => update({ start: event.target.value })} error={errors.start} />
      </div>
      <TextField id="event-place" label="Lugar" placeholder="Salón o dirección" value={draft.place} onChange={(event) => update({ place: event.target.value })} />
      {settings.formats.length > 1 && (
        <Field>
          <FieldLabel htmlFor="event-format">Formato</FieldLabel>
          <NativeSelect id="event-format" className="w-full" value={draft.format} onChange={(event) => {
              // Otro formato, otros puestos
              const format = bandFormat.parse(event.target.value);
              update({ format, positions: { ...lineups[format] } });
            }}>
            {settings.formats.map((format) => (
              <NativeSelectOption key={format} value={format}>
                {formatLabels[format]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
      )}
    </SettingsSection>
  );
}
