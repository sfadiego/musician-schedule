"use client";

import type { BandSettings } from "@ensamble/shared";
import { GroupHeading } from "@/components/ui/display/group-heading";
import type { AdminBand } from "../api";
import { useBandEditor } from "../hooks/use-band-editor";
import { BandListSection } from "./band-list-section";
import { EditBandDialog } from "./edit-band-dialog";
import { MessagesSection } from "./messages-section";
import { MoneySection } from "./money-section";
import { QuoteSection } from "./quote-section";
import { SettingsReadyNotice } from "./settings-ready-notice";

type Props = { bandId: string; initial: BandSettings; bands: AdminBand[] };

export function BandSettingsEditor({ bandId, initial, bands }: Props) {
  const { saved, justCompleted, save } = useBandEditor(bandId, initial);
  // La agrupación abierta se muestra con lo recién guardado
  const shown = bands.map((band) => (band.id === bandId ? { ...band, name: saved.identity.name, formats: saved.formats, logo: saved.logo } : band));

  // Bloques de la rejilla de Perfil, acomodados en el orden del código. En cada fila las tarjetas miden lo mismo (`*:grow`)
  return (
    <>
      {/* El aviso va al inicio de la pantalla, antes de "Tu cuenta" */}
      {justCompleted && (
        <div className="order-first min-w-0 lg:col-span-2">
          <SettingsReadyNotice />
        </div>
      )}
      <div className="flex min-w-0 flex-col *:grow lg:col-start-2">
        <BandListSection bands={shown} activeBandId={bandId} editAction={<EditBandDialog bandId={bandId} identity={saved.identity} formats={saved.formats} logo={saved.logo} onSave={save} />} />
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <GroupHeading>Ajustes de {saved.identity.name}</GroupHeading>
      </div>
      <div className="flex min-w-0 flex-col *:grow lg:col-start-1">
        <MoneySection initial={initial.pricing} initialFee={initial.managementFeeCents} onSave={save} />
      </div>
      <div className="flex min-w-0 flex-col *:grow lg:col-start-2">
        <QuoteSection initial={initial.quote} onSave={save} />
      </div>
      <div className="min-w-0 lg:col-span-2">
        <MessagesSection initial={initial.messages} onSave={save} />
      </div>
    </>
  );
}
