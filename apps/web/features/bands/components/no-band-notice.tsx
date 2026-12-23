"use client";

import { useState } from "react";
import type { BandSummary } from "@ensamble/shared";
import { MessageScreen } from "@/components/layout/message-screen";
import { Button } from "@/components/ui/actions/button";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { FieldError } from "@/components/ui/forms/field";
import { Modal } from "@/components/ui/overlays/modal";
import { requestToJoin } from "../api";
import { BandSearch } from "./band-search";

/** Músico sin agrupación (regla 2.2, spec 001 CA-15). Estado vacío, sin tarjeta (spec 002 CA-3). */
export function NoBandNotice() {
  const [open, setOpen] = useState(false);
  const [band, setBand] = useState<BandSummary | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function send() {
    if (!band) return;
    setPending(true);
    setFailure(null);
    try {
      await requestToJoin(band.id);
      setSentTo(band.name);
    } catch {
      setFailure("No pudimos enviar tu solicitud. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  function onOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setBand(null);
      setSentTo(null);
      setFailure(null);
    }
  }

  return (
    <MessageScreen
      heading="h2"
      title="Espera a que un administrador te agregue"
      description="Mientras tanto, puedes unirte a una agrupación o crear la tuya."
    >
      <Modal
        open={open}
        onOpenChange={onOpenChange}
        pending={pending}
        trigger={
          <Button type="button" className="w-full">
            Unirme a una agrupación
          </Button>
        }
        title={sentTo ? "Solicitud enviada" : "Unirme a una agrupación"}
        description={sentTo ? `El administrador de ${sentTo} la revisará.` : "Busca por nombre y envía tu solicitud."}
        footer={
          !sentTo && (
            <Button type="button" disabled={!band || pending} onClick={() => void send()}>
              {pending ? "Enviando…" : "Enviar solicitud"}
            </Button>
          )
        }
      >
        {!sentTo && (
          <>
            <BandSearch value={band} onChange={setBand} />
            {failure && <FieldError>{failure}</FieldError>}
          </>
        )}
      </Modal>
      <ButtonLink href="/bands" variant="outline" className="w-full">
        Crear una agrupación
      </ButtonLink>
    </MessageScreen>
  );
}
