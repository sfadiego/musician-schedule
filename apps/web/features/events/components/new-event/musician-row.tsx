"use client";

import { useId } from "react";
import { payMode, type Musician } from "@ensamble/shared";
import { Badge } from "@/components/ui/display/badge";
import { Checkbox } from "@/components/ui/forms/checkbox";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";
import { InstrumentBadges } from "./instrument-badges";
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
            <span className="font-semibold">
              {musician.name}
              {/* Junto al nombre, para no confundirlo con un instrumento */}
              {musician.isRegular && <span className="text-sm font-normal text-muted-foreground"> · Planta</span>}
            </span>
            <span className="text-sm font-normal text-muted-foreground">
              {formatMoney(musician.pay.rateCents)} {musician.pay.mode === payMode.enum.hour ? "por hora" : "fijo"}
            </span>
          </FieldLabel>
        </Field>
        {!musician.isRegistered && <InviteButton musician={musician} />}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 pl-6">
        <InstrumentBadges musician={musician} />
        {full && <Badge variant="outline">Puesto completo</Badge>}
        {!assigned && !team.hasPosition(musician) && <Badge variant="outline">Sin puesto</Badge>}
        {busy && <Badge variant="destructive">Ocupado a esa hora</Badge>}
        {covered && <Badge variant="outline">Cubre a {covered.name}</Badge>}
      </div>
      {musician.isRegular && !assigned && ((!full && team.hasPosition(musician)) || team.substituteOf(musician.id)) && <SubstituteDialog regular={musician} />}
    </li>
  );
}
