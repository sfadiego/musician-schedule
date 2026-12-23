import { useId } from "react";
import { fillMessageTemplate } from "@ensamble/shared";
import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";
import { Textarea } from "@/components/ui/forms/textarea";
import { exampleValues } from "../message-variables";

type Props = { label: string; value: string; onChange: (value: string) => void; onFocus: () => void; error?: string; ref: React.Ref<HTMLTextAreaElement> };

/** Plantilla de un mensaje con su vista previa. */
export function MessageTemplateField({ label, value, onChange, onFocus, error, ref }: Props) {
  const id = useId();
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        ref={ref}
        rows={6}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
      <figure className="rounded-lg bg-muted p-3 text-sm">
        <figcaption className="mb-1 font-semibold">Vista previa</figcaption>
        <p className="break-words whitespace-pre-wrap">{fillMessageTemplate(value, exampleValues)}</p>
      </figure>
    </Field>
  );
}
