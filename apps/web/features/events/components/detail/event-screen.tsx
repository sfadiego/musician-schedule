"use client";

import { useCallback, useState } from "react";
import { bandFormat, type EventRecord } from "@ensamble/shared";
import { MessageScreen } from "@/components/layout/message-screen";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { LoadFailure } from "@/components/ui/display/load-failure";
import { Skeleton } from "@/components/ui/display/skeleton";
import { getBandSettings, getLineup, restoreBand } from "@/features/bands/api";
import { switchBand } from "@/features/bands/server/switch-band";
import { getMusicians } from "@/features/musicians/api";
import { useFreshData } from "@/hooks/use-fresh-data";
import { getEvent } from "../../event-api";
import { EventView, type EventViewData } from "./event-view";

type Props = { id: string; bandId: string; bandName: string };

/** Carga el evento y lo que se necesita de su agrupación. */
export function EventScreen({ id, bandId, bandName }: Props) {
  const load = useCallback(async (): Promise<EventViewData | null | undefined> => {
    const event = await getEvent(id);
    if (!event) return null;
    // Un evento de otra agrupación la abre antes (reglas 2.5); la pantalla vuelve a cargar con ella
    if (event.summary.band.id !== bandId) {
      await switchBand(event.summary.band.id);
      return undefined;
    }
    restoreBand(bandId, bandName);
    const [settings, catalog] = await Promise.all([getBandSettings(bandId), getMusicians(bandId)]);
    const lineup = await getLineup(event.data.format ?? bandFormat.enum.other);
    return { event, settings, catalog, lineup, now: new Date() };
  }, [id, bandId, bandName]);
  const { data, failed, reload } = useFreshData(load);
  // Lo que cambió desde esta carga; al volver a cargar deja de valer
  const [change, setChange] = useState<{ base: EventViewData; event: EventRecord }>();

  if (failed) return <LoadFailure message="No pudimos cargar el evento." onRetry={reload} />;
  if (data === null) {
    return (
      <MessageScreen role="status" heading="h1" title="No encontramos ese evento" description="Puede que ya no exista: los datos de prueba se pierden al reiniciar el servidor.">
        <ButtonLink href="/calendar">Ir a la Agenda</ButtonLink>
      </MessageScreen>
    );
  }
  if (!data) return <Skeleton className="h-96 w-full rounded-2xl" />;
  const current = change?.base === data ? change.event : data.event;
  const onChange = (event: EventRecord) => setChange({ base: data, event });
  return <EventView {...data} event={current} justPublished={data.event.summary.isDraft && !current.summary.isDraft} onChange={onChange} />;
}
