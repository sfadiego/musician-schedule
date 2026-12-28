import { Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { logoFileSchema, logoType } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { FieldLegend, FieldSet } from "@/components/ui/forms/field";
import { FileField } from "@/components/ui/forms/file-field";
import { readImage } from "@/lib/read-image";
import { BandAvatar } from "./band-avatar";

type Props = { bandName: string; value: string | null; onChange: (value: string | null) => void };

export function LogoField({ bandName, value, onChange }: Props) {
  const [rejected, setRejected] = useState<string>();

  // Si el archivo no sirve, se conserva el logotipo anterior
  async function pick(file: File) {
    const check = logoFileSchema.safeParse({ type: file.type, size: file.size });
    if (!check.success) return setRejected(check.error.issues[0].message);
    try {
      onChange(await readImage(file));
      setRejected(undefined);
    } catch {
      setRejected("No pudimos leer la imagen. Prueba con otro archivo.");
    }
  }

  return (
    <FieldSet className="gap-2">
      <FieldLegend variant="label">Logotipo (opcional)</FieldLegend>
      <div className="flex items-center gap-3">
        <BandAvatar name={bandName} logo={value} className="size-16 text-lg" />
        <FileField
          label={value ? "Cambiar logotipo" : "Subir logotipo"}
          accept={logoType.options.join(",")}
          hint="PNG o JPG, hasta 2 MB. Se ve en la cotización."
          error={rejected}
          onPick={(file) => void pick(file)}
          icon={<Upload />}
        >
          {value && (
            <Button
              type="button"
              variant="link"
              className="px-0 text-destructive"
              onClick={() => {
                setRejected(undefined);
                onChange(null);
              }}
            >
              <Trash2 />
              Quitar
              <span className="sr-only"> logotipo</span>
            </Button>
          )}
        </FileField>
      </div>
    </FieldSet>
  );
}
