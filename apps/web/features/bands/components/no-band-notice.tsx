"use client";

import { useState } from "react";
import Link from "next/link";
import type { BandSummary } from "@ensamble/shared";
import { MessageScreen } from "@/components/layout/message-screen";
import { Button, buttonVariants } from "@/components/ui/actions/button";
import { FieldError } from "@/components/ui/forms/field";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/overlays/dialog";
import { requestToJoin } from "../api";
import { BandSearch } from "./band-search";

/** Músico sin agrupación (regla 2.2, spec 001 CA-15). Estado vacío, sin tarjeta (spec 002 CA-3). */
export function NoBandNotice() {
  const [open, setOpen] = useState(false);
  const [band, setBand] = useState<BandSummary | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  async function send() {
    if (!band) return;
    setFailure(null);
    try {
      await requestToJoin(band.id);
      setSentTo(band.name);
    } catch {
      setFailure("No pudimos enviar tu solicitud. Inténtalo de nuevo.");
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
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogTrigger render={<Button type="button" className="w-full" />}>Unirme a una agrupación</DialogTrigger>
        <DialogContent className="overscroll-contain">
          <DialogHeader>
            <DialogTitle>{sentTo ? "Solicitud enviada" : "Unirme a una agrupación"}</DialogTitle>
            <DialogDescription>
              {sentTo ? `El administrador de ${sentTo} la revisará.` : "Busca por nombre y envía tu solicitud."}
            </DialogDescription>
          </DialogHeader>
          {!sentTo && (
            <>
              <BandSearch value={band} onChange={setBand} />
              <FieldError>{failure}</FieldError>
              <Button type="button" disabled={!band} onClick={() => void send()}>
                Enviar solicitud
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Link href="/bands" className={buttonVariants({ variant: "outline", className: "w-full" })}>
        Crear una agrupación
      </Link>
    </MessageScreen>
  );
}
