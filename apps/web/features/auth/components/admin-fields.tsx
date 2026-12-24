import { Checkbox } from "@/components/ui/forms/checkbox";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { BandNameField } from "@/features/bands/components/band-name-field";
import { StateSelect } from "@/features/bands/components/state-select";
import { InstrumentPicker } from "@/features/musicians/components/instrument-picker";
import type { RegisterFormState } from "../hooks/use-register-form";

export function AdminFields({ form }: { form: RegisterFormState }) {
  return (
    <>
      <BandNameField value={form.bandName} onChange={form.setBandName} state={form.state} error={form.errors.bandName} />
      <StateSelect value={form.state} onChange={form.setState} />
      <Field orientation="horizontal">
        <Checkbox id="plays" checked={form.playsInstrument} onCheckedChange={(checked) => form.setPlaysInstrument(checked)} />
        <FieldLabel htmlFor="plays" className="min-h-11 flex-1 items-center">
          Toco un instrumento
        </FieldLabel>
      </Field>
      {form.playsInstrument && <InstrumentPicker label="Instrumentos que toco (opcional)" value={form.instruments} onChange={form.setInstruments} />}
    </>
  );
}
