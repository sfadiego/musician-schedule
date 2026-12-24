"use client";

import { Trash2, Upload } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { logoFileSchema, logoSchema, logoType } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FileField } from "@/components/ui/forms/file-field";
import { useAutosave } from "@/hooks/use-autosave";
import { readImage } from "@/lib/read-image";
import type { SaveSection } from "../save-section";

export function LogoSection({ initial, onSave }: { initial: string | null; onSave: SaveSection }) {
  const [logo, setLogo] = useState(initial);
  const [rejected, setRejected] = useState<string>();
  const { status, change, retry } = useAutosave<string | null>(logoSchema, (valid) => onSave("logo", valid));

  function set(next: string | null) {
    setRejected(undefined);
    setLogo(next);
    change(next, true);
  }

  // Si el archivo no sirve, se conserva el logotipo anterior
  async function pick(file: File) {
    const check = logoFileSchema.safeParse({ type: file.type, size: file.size });
    if (!check.success) return setRejected(check.error.issues[0].message);
    try {
      set(await readImage(file));
    } catch {
      setRejected("No pudimos leer la imagen. Prueba con otro archivo.");
    }
  }

  return (
    <SettingsSection id="logotipo" title="Logotipo" status={status} onRetry={retry}>
      {logo && (
        <div className="relative h-32 w-full">
          <Image src={logo} alt="Logotipo de la agrupación" fill unoptimized className="object-contain" />
        </div>
      )}
      <FileField
        label={logo ? "Cambiar logotipo" : "Subir logotipo"}
        accept={logoType.options.join(",")}
        hint="PNG o JPG, hasta 2 MB. Se ve en la cotización."
        error={rejected}
        onPick={(file) => void pick(file)}
        icon={<Upload />}
      />
      {logo && (
        <Button type="button" variant="destructive" className="self-start" onClick={() => set(null)}>
          <Trash2 />
          Quitar logotipo
        </Button>
      )}
    </SettingsSection>
  );
}
