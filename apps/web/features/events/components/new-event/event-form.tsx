"use client";

import { useEventForm, type EventFormData } from "../../hooks/use-event-form";
import { BandLine } from "./band-line";
import { BandSwitcher } from "./band-switcher";
import { BreakdownSection } from "./breakdown-section";
import { ChargeSection } from "./charge-section";
import { ClientSection } from "./client-section";
import { ClothesSection } from "./clothes-section";
import { EventFormContext } from "./event-form-context";
import { LeaveDialog } from "./leave-dialog";
import { MusiciansSection } from "./musicians-section";
import { ProgressHeader } from "./progress-header";
import { ScheduleSection } from "./schedule-section";

export function EventForm({ data, date }: { data: EventFormData; date: string }) {
  const form = useEventForm(data, date);
  return (
    <EventFormContext value={form}>
      <BandLine
        identity={data.settings.identity}
        logo={data.settings.logo}
        format={form.draft.format}
        // Un borrador ya es de su agrupación
        switcher={data.adminBands.length > 1 && !data.draft ? <BandSwitcher bands={data.adminBands} bandId={data.bandId} dirty={form.dirty} /> : undefined}
      />
      <ProgressHeader />
      {/* Lo que recibe el foco no queda debajo de la barra fija */}
      <div className="[&_:is(input,textarea,select,button,a,[role=checkbox])]:scroll-mt-48 [&_:is(input,textarea,select,button,a,[role=checkbox])]:scroll-mb-24 md:[&_:is(input,textarea,select,button,a,[role=checkbox])]:scroll-mt-52">
        {/* Las columnas dependen del ancho libre, no de la pantalla: la barra lateral ocupa espacio */}
        <div className="@container min-w-0">
          {/* El orden del código es el del celular */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 flex min-w-0 flex-col gap-4 *:last:grow @3xl:col-span-7">
              <ClientSection />
              <ScheduleSection />
              <ClothesSection />
            </div>
            <div className="col-span-12 flex min-w-0 flex-col gap-4 *:last:grow @3xl:col-span-5">
              <ChargeSection />
              <BreakdownSection />
            </div>
            <div className="col-span-12 min-w-0">
              <MusiciansSection />
            </div>
          </div>
        </div>
      </div>
      <LeaveDialog />
    </EventFormContext>
  );
}
