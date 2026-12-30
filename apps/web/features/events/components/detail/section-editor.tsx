"use client";

import { useCallback, useState } from "react";
import { eventSection, saveStatus, type EventRecord, type EventSection } from "@ensamble/shared";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/actions/button";
import { LoadFailure } from "@/components/ui/display/load-failure";
import { SectionAccordion } from "@/components/ui/display/settings-section";
import { Skeleton } from "@/components/ui/display/skeleton";
import { FieldError } from "@/components/ui/forms/field";
import { Modal } from "@/components/ui/overlays/modal";
import { useFreshData } from "@/hooks/use-fresh-data";
import { formatShortDate } from "@/lib/format";
import { updateSection } from "../../event-api";
import { loadEventFormData } from "../../form-data";
import { useEventForm, type EventFormData } from "../../hooks/use-event-form";
import { publishLabels } from "../../publish-labels";
import { BreakdownSection } from "../new-event/breakdown-section";
import { ChargeSection } from "../new-event/charge-section";
import { ClientSection } from "../new-event/client-section";
import { ClothesSection } from "../new-event/clothes-section";
import { EventFormContext } from "../new-event/event-form-context";
import { LeaveDialog } from "../new-event/leave-dialog";
import { MusiciansSection } from "../new-event/musicians-section";
import { ScheduleSection } from "../new-event/schedule-section";

const titles: Record<EventSection, string> = {
  [eventSection.enum.data]: "Editar datos",
  [eventSection.enum.charge]: "Editar cobro",
  [eventSection.enum.musicians]: "Editar músicos",
};

type Props = {
  section: EventSection;
  event: EventRecord;
  /** La cuota del evento, que puede no ser la de la configuración actual */
  managementFeeCents: number;
  onSaved: (event: EventRecord) => void;
  onCancel: () => void;
};

/** Edita una sección con las mismas piezas y validaciones del alta. Datos y cobro van en una ventana; músicos no cabe y ocupa la pantalla. */
export function SectionEditor(props: Props) {
  const { event } = props;
  const load = useCallback(() => loadEventFormData(event.summary.band.id, event.data), [event]);
  const { data, failed, reload } = useFreshData(load);

  // La ventana se monta una sola vez, ya con los datos: cambiar una ventana por otra la cerraría
  if (failed) return <LoadFailure message="No pudimos cargar lo necesario para editar." onRetry={reload} />;
  // Músicos ocupa la pantalla, así que ahí sí se avisa que está cargando
  if (!data) return props.section === eventSection.enum.musicians ? <Skeleton className="h-96 w-full rounded-2xl" /> : null;
  return <EditorForm {...props} data={data} />;
}

function EditorForm({ section, event, managementFeeCents, onSaved, onCancel, data }: Props & { data: EventFormData }) {
  const published = !event.summary.isDraft;
  const form = useEventForm({ ...data, settings: { ...data.settings, managementFeeCents } }, "", {
    published,
    persist: async (draft) => onSaved(await updateSection(event.summary.id, draft, data.settings.pricing)),
  });
  // Un publicado no se guarda incompleto
  const missing = published ? form.missing : [];
  const saving = form.status === saveStatus.enum.saving;
  // Cerrar con la X, Escape o tocando fuera puede ser sin querer: con cambios, se pregunta
  const [discarding, setDiscarding] = useState(false);

  const actions = (
    <>
      <Button type="button" variant="outline" disabled={saving} onClick={onCancel}>
        Cancelar
      </Button>
      <Button type="button" disabled={saving || missing.length > 0} onClick={() => void form.save(false)}>
        {saving ? "Guardando…" : "Guardar"}
      </Button>
    </>
  );
  const notices = (
    <>
      {missing.length > 0 && <p className="rounded-xl bg-warning-muted p-3 text-sm font-semibold text-warning">No se puede guardar, falta: {missing.map((field) => publishLabels[field]).join(", ")}.</p>}
      {form.status === saveStatus.enum.invalid && <FieldError>Revisa los datos marcados</FieldError>}
      {form.status === saveStatus.enum.failed && <FieldError>No pudimos guardar. Lo que escribiste sigue aquí.</FieldError>}
    </>
  );

  if (section === eventSection.enum.musicians) {
    return (
      <EventFormContext value={form}>
        <PageHeader title={titles[section]} eyebrow={`${event.summary.type} · ${event.data.client || "Sin cliente"} · ${formatShortDate(event.data.date)}`} />
        <div className="flex flex-col gap-4">
          <MusiciansSection />
          {notices}
          {/* La lista es larga: los botones quedan a la mano, en celular sobre el menú inferior */}
          <div className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-[5] -mx-4 flex gap-2.5 border-t bg-background px-4 py-3 *:flex-1 sm:justify-end sm:*:flex-none md:bottom-0 md:mx-0 md:px-0">{actions}</div>
        </div>
        <LeaveDialog />
      </EventFormContext>
    );
  }

  return (
    <EventFormContext value={form}>
      <Modal
        open
        wide
        title={titles[section]}
        pending={saving}
        onOpenChange={(open) => {
          if (open) return;
          if (form.dirty) setDiscarding(true);
          else onCancel();
        }}
        footer={actions}
      >
        {section === eventSection.enum.data && (
          <SectionAccordion defaultOpen="cliente">
            <ClientSection />
            <ScheduleSection />
            <ClothesSection />
          </SectionAccordion>
        )}
        {section === eventSection.enum.charge && (
          <SectionAccordion defaultOpen="cobro">
            <ChargeSection />
            <BreakdownSection />
          </SectionAccordion>
        )}
        {notices}
      </Modal>
      <Modal
        open={discarding}
        onOpenChange={setDiscarding}
        title="¿Descartar los cambios?"
        description="Se pierde lo que cambiaste en esta ventana."
        footer={
          <>
            <Button type="button" variant="outline" onClick={() => setDiscarding(false)}>
              Seguir editando
            </Button>
            <Button type="button" variant="destructive" onClick={onCancel}>
              Descartar
            </Button>
          </>
        }
      />
      <LeaveDialog />
    </EventFormContext>
  );
}
