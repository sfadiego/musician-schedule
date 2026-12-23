import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";
import { Textarea } from "@/components/ui/forms/textarea";

type Props = { id: string; label: string; error?: string; hint?: string } & React.ComponentProps<typeof Textarea>;

/** Etiqueta, caja de texto, ayuda y error enlazados para lectores de pantalla. */
export function TextareaField({ id, label, error, hint, ...props }: Props) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea id={id} aria-invalid={!!error} aria-describedby={describedBy} {...props} />
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  );
}
