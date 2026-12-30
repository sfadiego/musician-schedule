"use client";

import { useState } from "react";
import { UserPlusIcon } from "lucide-react";
import { normalizeText } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { CheckboxField } from "@/components/ui/forms/checkbox-field";
import { FieldError } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { useForm } from "./event-form-context";
import { LineupEditor } from "./lineup-editor";
import { MusicianRow } from "./musician-row";
import { NewMusicianDialog } from "./new-musician-dialog";

export function MusiciansSection() {
  const { draft, team } = useForm();
  const [query, setQuery] = useState("");
  const text = normalizeText(query);
  const hidden = team.musicians.length - team.visible.length;
  const found = team.visible.filter((musician) => normalizeText(`${musician.name} ${musician.instruments.join(" ")}`).includes(text));

  return (
    <SettingsSection id="musicos" title="Músicos" note={`${draft.musicians.length} marcados`}>
      {/* Arriba de la lista: el avance se ve mientras se marca */}
      <LineupEditor />
      <div className="grid grid-cols-12 items-end gap-3">
        <div className="col-span-12 md:col-span-5">
          <TextField id="musician-search" label="Buscar músico" placeholder="Nombre o instrumento" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <div className="col-span-12 md:col-span-4">
          <CheckboxField label="Asignar músicos de planta" checked={team.regularsAssigned} onChange={team.assignRegulars} />
        </div>
        <div className="col-span-12 flex md:col-span-3 md:justify-end">
          <NewMusicianDialog
            onAdded={team.added}
            trigger={
              <Button type="button" variant="outline" className="w-full md:w-auto">
                <UserPlusIcon />
                Agregar músico
              </Button>
            }
          />
        </div>
      </div>
      {team.busyFailed && <FieldError>No pudimos revisar quién está ocupado a esa hora.</FieldError>}
      <ul className="grid grid-cols-12 gap-2">
        {found.map((musician) => (
          <MusicianRow key={musician.id} musician={musician} />
        ))}
      </ul>
      {found.length === 0 && <p className="text-sm text-muted-foreground">Ningún músico coincide.</p>}
      {hidden > 0 && <p className="text-sm text-muted-foreground">{hidden === 1 ? "1 músico oculto porque sus instrumentos no tienen puesto." : `${hidden} músicos ocultos porque sus instrumentos no tienen puesto.`}</p>}
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {team.addedHidden && `Se agregó a ${team.addedHidden.name}. No se ve porque ninguno de sus instrumentos tiene puesto en este evento.`}
      </p>
    </SettingsSection>
  );
}
