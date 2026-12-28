import { Switch } from "@base-ui/react/switch";

type Props = { label: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean };

/** Interruptor con su etiqueta; toda la fila (44 px) lo cambia. */
export function SwitchField({ label, checked, onChange, disabled }: Props) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-semibold has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50">
      <Switch.Root checked={checked} onCheckedChange={onChange} disabled={disabled} className="flex h-6 w-10 shrink-0 items-center rounded-full bg-input p-[3px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:bg-primary">
        <Switch.Thumb className="size-[18px] rounded-full bg-card transition-transform data-checked:translate-x-4" />
      </Switch.Root>
      {label}
    </label>
  );
}
