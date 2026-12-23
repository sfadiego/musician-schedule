"use client";

import { useCallback } from "react";
import { LoadFailure } from "@/components/ui/display/load-failure";
import { Skeleton } from "@/components/ui/display/skeleton";
import { useFreshData } from "@/hooks/use-fresh-data";
import { getAdminBands, getBandSettings } from "../api";
import { BandSettingsEditor } from "./band-settings-editor";

/** Configuración de la agrupación activa del administrador (reglas 2.9). */
export function BandSettings({ bandId }: { bandId: string }) {
  const load = useCallback(async () => {
    const [settings, bands] = await Promise.all([getBandSettings(bandId), getAdminBands()]);
    return { bandId, settings, bands };
  }, [bandId]);
  const { data, failed, reload } = useFreshData(load);

  // Mientras no hay datos, ocupa la segunda columna
  const placeholder = "lg:col-start-2 lg:row-start-1";
  if (failed)
    return (
      <div className={placeholder}>
        <LoadFailure message="No pudimos cargar la configuración de tu agrupación." onRetry={reload} />
      </div>
    );
  if (!data) return <Skeleton className={`h-96 w-full rounded-2xl ${placeholder}`} />;
  return <BandSettingsEditor key={data.bandId} bandId={data.bandId} initial={data.settings} bands={data.bands} />;
}
