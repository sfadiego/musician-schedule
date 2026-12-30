"use client";

import { useState } from "react";
import { UserPlusIcon } from "lucide-react";
import { normalizeText, type Musician } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { WrapButton } from "@/components/ui/actions/wrap-button";
import { Badge } from "@/components/ui/display/badge";
import { TextField } from "@/components/ui/forms/text-field";
import { Modal } from "@/components/ui/overlays/modal";
import { useForm } from "./event-form-context";
import { NewMusicianDialog } from "./new-musician-dialog";

/** Quién cubre a un músico de planta: primero los del mismo instrumento (reglas 2.11). */
export function SubstituteDialog({ regular }: { regular: Musician }) {
  const { team } = useForm();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const current = team.substituteOf(regular.id);
  const slot = team.slotOf(regular);
  const text = normalizeText(query);
  const found = team.musicians
    .filter((musician) => !musician.isRegular && !team.isAssigned(musician.id) && normalizeText(`${musician.name} ${musician.instruments.join(" ")}`).includes(text))
    .sort((a, b) => Number(b.instruments.includes(slot)) - Number(a.instruments.includes(slot)));

  function choose(substitute?: Musician) {
    team.setSubstitute(regular.id, substitute);
    setOpen(false);
  }

  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery("");
      }}
      trigger={
        <Button type="button" variant="outline" size="sm" className="min-h-11 whitespace-normal">
          {current ? `Suplente: ${current.name} · Cambiar` : `Elegir suplente de ${slot}`}
        </Button>
      }
      title={`Suplente de ${regular.name}`}
      description={slot}
      footer={
        <>
          {current && (
            <Button type="button" variant="outline" onClick={() => choose()}>
              Quitar suplente
            </Button>
          )}
          <NewMusicianDialog
            instrument={slot}
            onAdded={(musician) => {
              team.added(musician, regular.id);
              setOpen(false);
            }}
            trigger={
              <Button type="button">
                <UserPlusIcon />
                Músico nuevo
              </Button>
            }
          />
        </>
      }
    >
      <TextField id={`substitute-${regular.id}`} label="Buscar músico" placeholder="Nombre o instrumento" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul className="flex flex-col gap-1">
        {found.map((musician) => (
          <li key={musician.id}>
            <WrapButton className="flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2 hover:bg-muted" onClick={() => choose(musician)}>
              <span className="font-semibold">{musician.name}</span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                {team.busy.includes(musician.id) && <Badge variant="destructive">Ocupado</Badge>}
                {musician.instruments.join(", ")}
              </span>
            </WrapButton>
          </li>
        ))}
      </ul>
      {found.length === 0 && <p className="text-sm text-muted-foreground">No hay suplentes disponibles con ese dato.</p>}
    </Modal>
  );
}
