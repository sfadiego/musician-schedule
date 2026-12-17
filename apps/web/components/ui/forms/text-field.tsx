import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";
import { Input } from "@/components/ui/forms/input";

type Props = { id: string; label: string; error?: string } & React.ComponentProps<typeof Input>;

/** Etiqueta, campo y error enlazados para lectores de pantalla. */
export function TextField({ id, label, error, ...props }: Props) {
  const errorId = `${id}-error`;
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} {...props} />
      <FieldError id={errorId}>{error}</FieldError>
    </Field>
  );
}
