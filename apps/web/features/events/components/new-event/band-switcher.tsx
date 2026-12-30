"use client";

import { useState } from "react";
import { Button } from "@/components/ui/actions/button";
import { FieldError } from "@/components/ui/forms/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { Modal } from "@/components/ui/overlays/modal";
import type { AdminBand } from "@/features/bands/api";
import { switchBand } from "@/features/bands/server/switch-band";

type Props = { bands: AdminBand[]; bandId: string; dirty?: boolean };

/** Con qué agrupación se crea el evento. Al cambiarla el alta empieza de nuevo; con cambios sin guardar, pregunta. */
export function BandSwitcher({ bands, bandId, dirty = false }: Props) {
  const [asked, setAsked] = useState<AdminBand>();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function open({ id, name }: AdminBand) {
    setAsked(undefined);
    setPending(true);
    setFailed(false);
    try {
      await switchBand(id, name);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  function choose(id: string) {
    const band = bands.find((item) => item.id === id);
    if (!band) return;
    if (dirty) setAsked(band);
    else void open(band);
  }

  return (
    <>
      <NativeSelect aria-label="Agrupación" className="max-w-full font-semibold" value={bandId} disabled={pending} onChange={(event) => choose(event.target.value)}>
        {bands.map((band) => (
          <NativeSelectOption key={band.id} value={band.id}>
            {band.name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {failed && <FieldError>No pudimos cambiar de agrupación. Inténtalo de nuevo.</FieldError>}
      <Modal
        open={!!asked}
        onOpenChange={(next) => !next && setAsked(undefined)}
        title={`¿Cambiar a ${asked?.name}?`}
        description="El evento empieza de nuevo: se pierde lo que capturaste desde la última vez que guardaste."
        footer={
          <>
            <Button type="button" variant="outline" onClick={() => setAsked(undefined)}>
              Seguir aquí
            </Button>
            <Button type="button" variant="destructive" onClick={() => asked && void open(asked)}>
              Cambiar sin guardar
            </Button>
          </>
        }
      />
    </>
  );
}
