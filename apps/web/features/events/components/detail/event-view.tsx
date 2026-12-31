import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { agendaStatus, eventSection, eventStatus, type EventSection, canCancel, canConfirm, canDelete, canEditEvent, cancelMessage, keptCents, paidDepositCents, currentStatusOf, eventAmounts, eventMessageValues, fillMessageTemplate, lineupProgress, missingToPublish, whatsappShareUrl, type CancellationInput } from "@ensamble/shared";
import type { BandSettings, EventRecord, Musician } from "@ensamble/shared";
import { PageHeader } from "@/components/layout/page-header";
import { FieldError } from "@/components/ui/forms/field";
import { dayKey } from "@/lib/calendar";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { cancel, confirmEvent, publish, remove, setDeposit } from "../../event-api";
import { useEventActions } from "../../hooks/use-event-actions";
import { EventTags } from "../event-tags";
import { BandLine } from "../new-event/band-line";
import { CancelledCard } from "./cancelled-card";
import { ChargeSummary } from "./charge-summary";
import { ClashNotice } from "./clash-notice";
import { DataSummary } from "./data-summary";
import { MusiciansSummary } from "./musicians-summary";
import { PublishCard } from "./publish-card";
import { PublishedCard } from "./published-card";
import { RemovalActions } from "./removal-actions";
import { EditButton } from "./edit-button";
import { SectionEditor } from "./section-editor";
import { SplitSummary } from "./split-summary";

export type EventViewData = {
  event: EventRecord;
  settings: BandSettings;
  catalog: Musician[];
  /** Puestos del formato, para un evento que no guardó los suyos */
  lineup: Record<string, number>;
  /** Cuándo se consultó: de ahí sale "por finalizar" */
  now: Date;
};

type Props = EventViewData & { justPublished: boolean; onChange: (event: EventRecord) => void };

export function EventView({ event, settings, catalog, lineup, now, justPublished, onChange }: Props) {
  const { summary, data } = event;
  const { pending, failure, run } = useEventActions(onChange);
  const { priceCents, depositCents } = eventAmounts(data, settings.pricing);
  const managementFeeCents = event.managementFeeCents ?? settings.managementFeeCents;
  const editable = canEditEvent(summary, now);
  const open = !summary.isDraft && editable;
  const status = currentStatusOf(summary, now);
  // De un cancelado no hay saldo por cobrar ni reparto
  const cancelled = status === eventStatus.enum.cancelled;
  const today = dayKey(now, summary.band.timeZone);
  const [editing, setEditing] = useState<EventSection>();
  const [saved, setSaved] = useState(false);
  const [justCancelled, setJustCancelled] = useState(false);
  const router = useRouter();
  // La ventana de edición se quita al cerrarse: el foco se regresa a mano al botón que la abrió
  const opener = useRef<HTMLElement>(null);
  const closeEditor = () => {
    setEditing(undefined);
    requestAnimationFrame(() => opener.current?.focus());
  };
  const editAction = (section: EventSection, label: string) =>
    editable ? (
      <EditButton
        label={label}
        onClick={(button) => {
          opener.current = button;
          setSaved(false);
          setEditing(section);
          if (section === eventSection.enum.musicians) window.scrollTo(0, 0);
        }}
      />
    ) : undefined;
  const positions = Object.keys(data.positions).length ? data.positions : lineup;
  const vacancies = lineupProgress(
    positions,
    data.musicians.map((musician) => musician.instrument),
  )
    .rows.filter((row) => row.total > row.taken)
    .map((row) => `${row.instrument} (${row.total - row.taken})`);

  const eventName = `${summary.type} · ${data.client || "Sin cliente"}, ${data.date ? formatShortDate(data.date) : "sin fecha"}`;
  const cancelThis = async (input: CancellationInput) => {
    const next = await cancel(summary.id, input);
    setSaved(false);
    setJustCancelled(true);
    onChange(next);
  };
  const deleteThis = async () => {
    await remove(summary.id);
    router.push("/calendar");
  };

  return (
    <>
      {/* Editar músicos ocupa la pantalla: el detalle se oculta sin desmontarse, para regresar el foco a su botón */}
      <div hidden={editing === eventSection.enum.musicians}>
        <PageHeader title={`${summary.type} · ${data.client || "Sin cliente"}`} />
        <BandLine identity={settings.identity} logo={settings.logo} format={data.format} />
        <div className="mb-4">
          <EventTags status={status} depositStatus={summary.depositStatus} isDraft={summary.isDraft} hasClash={summary.hasClash} />
        </div>
        {editable && !!event.clashes?.length && <ClashNotice clashes={event.clashes} />}
        {status === agendaStatus.enum.to_close && <p className="mb-4 rounded-2xl bg-warning-muted p-3 font-semibold text-warning">El evento ya pasó: falta finalizarlo.</p>}
        {saved && summary.isDraft && (
          <p role="status" className="mb-4 rounded-2xl bg-success-muted p-3 font-semibold text-success">
            Cambios guardados.
          </p>
        )}
        {summary.isDraft && (
          <PublishCard
            missing={missingToPublish(data, settings.pricing, today)}
              dateIsPast={data.date !== "" && data.date < today}
            // Si falla, la ventana sigue abierta y lo dice
            onPublish={async () => onChange(await publish(summary.id, settings.pricing, managementFeeCents))}
          />
        )}
        {open && (
          <PublishedCard
            whatsappUrl={whatsappShareUrl(fillMessageTemplate(settings.messages.group, eventMessageValues(data, formatShortDate(data.date))))}
            justPublished={justPublished}
            saved={saved}
            pending={pending}
            onConfirm={canConfirm(summary, data.trusted) ? () => void run(() => confirmEvent(summary.id)) : undefined}
          />
        )}
        {/* De una fecha que ya pasó no hay nada que avisar */}
        {cancelled && data.date >= today && <CancelledCard whatsappUrl={whatsappShareUrl(cancelMessage(data, formatShortDate(data.date)))} justCancelled={justCancelled} />}
        {failure && <FieldError className="mb-4">{failure}</FieldError>}
        {/* Las columnas dependen del ancho libre, no de la pantalla: la barra lateral ocupa espacio */}
        <div className="@container">
          {/* En dos columnas, las tarjetas de una fila miden lo mismo: Datos y Cobro a la izquierda */}
          <div className={cn("grid gap-4 @3xl:grid-flow-col @3xl:grid-cols-2 @3xl:grid-rows-[auto_auto] [&>*]:min-w-0", cancelled && "@3xl:[&>#musicos]:row-span-2")}>
            <DataSummary data={data} action={editAction(eventSection.enum.data, "datos")} />
            <ChargeSummary
              hours={data.hours}
              priceCents={priceCents}
              depositCents={depositCents}
              deposit={summary.depositStatus}
              cancelled={cancelled}
              cancellation={event.cancellation && { ...event.cancellation, keptCents: keptCents(data, event.cancellation) }}
              action={editAction(eventSection.enum.charge, "cobro")}
              trusted={data.trusted}
              pending={pending}
              onDeposit={open ? (next) => void run(() => setDeposit(summary.id, next)) : undefined}
            />
            <MusiciansSummary musicians={data.musicians} catalog={catalog} hours={data.hours ?? 0} vacancies={vacancies} action={editAction(eventSection.enum.musicians, "músicos")} />
            {!cancelled && <SplitSummary data={data} priceCents={priceCents ?? 0} managementFeeCents={managementFeeCents} />}
          </div>
        </div>
        <RemovalActions
          eventName={eventName}
          paidCents={paidDepositCents(data)}
          onCancel={canCancel(summary) ? cancelThis : undefined}
          onDelete={canDelete(summary, data) ? deleteThis : undefined}
        />
      </div>
      {editing && (
        <SectionEditor
          section={editing}
          event={event}
          managementFeeCents={managementFeeCents}
          onCancel={closeEditor}
          onSaved={(next) => {
            closeEditor();
            setSaved(true);
            onChange(next);
          }}
        />
      )}
    </>
  );
}
