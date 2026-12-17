import { BandSearch } from "@/features/bands/components/band-search";
import { StateSelect } from "@/features/bands/components/state-select";
import { InstrumentPicker } from "@/features/musicians/components/instrument-picker";
import type { RegisterFormState } from "../hooks/use-register-form";

export function MusicianFields({ form }: { form: RegisterFormState }) {
  return (
    <>
      <InstrumentPicker value={form.instruments} onChange={form.setInstruments} error={form.errors.instruments} />
      <StateSelect value={form.state} onChange={form.setState} />
      <BandSearch state={form.state} value={form.band} onChange={form.setBand} />
    </>
  );
}
