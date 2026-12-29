"use client";

import { useId } from "react";
import { payMode, type Musician } from "@ensamble/shared";
import { Badge } from "@/components/ui/display/badge";
import { Checkbox } from "@/components/ui/forms/checkbox";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";
import { InviteButton } from "./invite-button";
import { SubstituteDialog } from "./substitute-dialog";

export function MusicianRow({ musician }: { musician: Musician }) {
  const id = useId();
  const { team } = useForm();
  const assigned = team.isAssigned(musician.id);
  const busy = team.busy.includes(musician.id);
  const full = !assigned && team.isFull(musician);
  const covered = team.musicians.find((item) => item.id === team.covering(musician.id));

  return (
    <li className={cn("col-span-12 flex flex-col gap-2 rounded-xl border p-3 md:col-span-6 xl:col-span-4", assigned && "border-primary")}>
      <div className="flex items-start gap-2">
        <Field orientation="horizontal" className="min-w-0 flex-1 items-start">
          <Checkbox id={id} className="mt-0.5" checked={assigned} disabled={full} onCheckedChange={(checked) => team.toggle(musician, checked)} />
          <FieldLabel htmlFor={id} className="min-h-11 grow flex-col items-start gap-0.5">
            <span className="font-semibold">{musician.name}</span>
            <span className="text-sm font-normal text-muted-foreground">
              {musician.instrument} · {formatMoney(musician.pay.rateCents)} {musician.pay.mode === payMode.enum.hour ? "por hora" : "fijo"}
            </span>
          </FieldLabel>
        </Field>
        {!musician.isRegistered && <InviteButton musician={musician} />}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 empty:hidden">
        {musician.isRegular && <Badge variant="neutral">Planta</Badge>}
        {full && <Badge variant="neutral">Puesto completo</Badge>}
        {busy && <Badge variant="destructive">Ocupado a esa hora</Badge>}
        {covered && <Badge variant="neutral">Cubre a {covered.name}</Badge>}
      </div>
      {musician.isRegular && !assigned && (!full || team.substituteOf(musician.id)) && <SubstituteDialog regular={musician} />}
    </li>
  );
}
