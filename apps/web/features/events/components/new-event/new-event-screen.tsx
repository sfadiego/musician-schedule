"use client";

import { useCallback } from "react";
import { missingSetup } from "@ensamble/shared";
import { MessageScreen } from "@/components/layout/message-screen";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { LoadFailure } from "@/components/ui/display/load-failure";
import { Skeleton } from "@/components/ui/display/skeleton";
import { restoreBand } from "@/features/bands/api";
import { switchBand } from "@/features/bands/server/switch-band";
import { useFreshData } from "@/hooks/use-fresh-data";
import { getDraft } from "../../draft-api";
import { loadEventFormData } from "../../form-data";
import { BandLine } from "./band-line";
import { BandSwitcher } from "./band-switcher";
import { EventForm } from "./event-form";
import { MissingSetup } from "./missing-setup";

type Props = { bandId: string; bandName: string; date?: string; draftId?: string };

/** Carga lo que necesita el alta de la agrupación abierta. */
export function NewEventScreen({ bandId, bandName, date, draftId }: Props) {
  const load = useCallback(async () => {
    const stored = draftId ? await getDraft(draftId) : undefined;
    if (stored === null) return null;
    // Un borrador de otra agrupación la abre antes (reglas 2.5); la pantalla vuelve a cargar con ella
    if (stored && stored.bandId !== bandId) {
      await switchBand(stored.bandId);
      return undefined;
    }
    restoreBand(bandId, bandName);
    const form = await loadEventFormData(bandId, stored?.draft);
    return { ...form, steps: missingSetup(form.settings, form.musicians) };
  }, [bandId, bandName, draftId]);
  const { data, failed, reload } = useFreshData(load);

  if (failed) return <LoadFailure message="No pudimos cargar lo necesario para el evento." onRetry={reload} />;
  if (data === null) {
    return (
      <MessageScreen role="status" heading="h2" title="No encontramos ese borrador" description="Puede que ya no exista: los datos de prueba se pierden al reiniciar el servidor.">
        <ButtonLink href="/calendar">Ir a la Agenda</ButtonLink>
      </MessageScreen>
    );
  }
  if (!data) return <Skeleton className="h-96 w-full rounded-2xl" />;
  if (data.steps.length) {
    return (
      <>
        <BandLine
          identity={data.settings.identity}
          logo={data.settings.logo}
          switcher={data.adminBands.length > 1 && !data.draft ? <BandSwitcher bands={data.adminBands} bandId={data.bandId} /> : undefined}
        />
        <MissingSetup steps={data.steps} />
      </>
    );
  }
  // Una fecha pasada en la dirección no se precarga
  return <EventForm key={data.draft?.id ?? data.bandId} data={data} date={date && date >= data.today ? date : ""} />;
}
