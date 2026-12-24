"use client";

import { Users } from "lucide-react";
import type { BandSettings } from "@ensamble/shared";
import { ButtonLink } from "@/components/ui/actions/button-link";
import type { AdminBand } from "../api";
import { useBandEditor } from "../hooks/use-band-editor";
import { BandListSection } from "./band-list-section";
import { EditBandDialog } from "./edit-band-dialog";
import { FeeSection } from "./fee-section";
import { FormatsSection } from "./formats-section";
import { LogoSection } from "./logo-section";
import { MessagesSection } from "./messages-section";
import { PricingSection } from "./pricing-section";
import { QuoteSection } from "./quote-section";
import { SettingsReadyNotice } from "./settings-ready-notice";

type Props = { bandId: string; initial: BandSettings; bands: AdminBand[] };

export function BandSettingsEditor({ bandId, initial, bands }: Props) {
  const { saved, justCompleted, save } = useBandEditor(bandId, initial);
  // La agrupación abierta se muestra con lo recién guardado
  const shown = bands.map((band) => (band.id === bandId ? { ...band, name: saved.identity.name, formats: saved.formats } : band));

  // Tres bloques de la rejilla de Perfil: dos columnas y, debajo, los mensajes a todo lo ancho
  return (
    <>
      <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2">
        <BandListSection bands={shown} activeBandId={bandId} editAction={<EditBandDialog bandId={bandId} identity={saved.identity} onSave={save} />} />
        <FormatsSection initial={initial.formats} onSave={save} />
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <PricingSection initial={initial.pricing} onSave={save} />
        <FeeSection initial={initial.managementFeeCents} onSave={save} />
        {justCompleted && <SettingsReadyNotice />}
        <ButtonLink href="/musicians" variant="outline">
          <Users />
          Músicos y sueldos
        </ButtonLink>
        <LogoSection initial={initial.logo} onSave={save} />
        <QuoteSection initial={initial.quote} onSave={save} />
      </div>
      <div className="min-w-0 lg:col-span-2 lg:row-start-3">
        <MessagesSection initial={initial.messages} onSave={save} />
      </div>
    </>
  );
}
