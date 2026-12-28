"use client";

import { ArrowLeftRight, ChevronRight, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/actions/button";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { Badge } from "@/components/ui/display/badge";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FieldError } from "@/components/ui/forms/field";
import type { AdminBand } from "../api";
import { formatLabels } from "../format-labels";
import { switchBand } from "../server/switch-band";
import { BandAvatar } from "./band-avatar";
import { CreateBandDialog } from "./create-band-dialog";

type Props = { bands: AdminBand[]; activeBandId: string; editAction: React.ReactNode };

export function BandListSection({ bands, activeBandId, editAction }: Props) {
  const [opening, setOpening] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  async function open({ id: bandId, name }: AdminBand) {
    setOpening(bandId);
    setFailure(null);
    try {
      await switchBand(bandId, name);
    } catch {
      setFailure("No pudimos abrir la agrupación. Inténtalo de nuevo.");
    } finally {
      setOpening(null);
    }
  }

  return (
    <SettingsSection id="agrupaciones" title="Agrupaciones que administro">
      <ul className="flex flex-col divide-y">
        {bands.map((band) => (
          <li key={band.id} className="flex flex-col gap-2 py-3">
            <div className="flex min-h-11 items-center gap-3">
              <BandAvatar name={band.name} logo={band.logo} />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold break-words">{band.name}</span>
                <span className="block text-sm text-muted-foreground">{band.formats.map((format) => formatLabels[format]).join(", ") || "Elige un formato"}</span>
                {band.id === activeBandId && <Badge variant="success">Abierta</Badge>}
              </span>
              {band.id === activeBandId ? (
                editAction
              ) : (
                <Button type="button" variant="outline" disabled={opening !== null} onClick={() => void open(band)}>
                  <ArrowLeftRight />
                  {opening === band.id ? "Abriendo…" : "Abrir"}
                  <span className="sr-only"> {band.name}</span>
                </Button>
              )}
            </div>
            {band.id === activeBandId && (
              <ButtonLink href="/musicians" variant="ghost" className="w-full justify-start">
                <Users />
                Músicos y sueldos
                <ChevronRight className="ml-auto" />
              </ButtonLink>
            )}
          </li>
        ))}
      </ul>
      <FieldError>{failure}</FieldError>
      <CreateBandDialog />
    </SettingsSection>
  );
}
