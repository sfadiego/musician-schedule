"use client";

import { ChevronRightIcon, ClipboardListIcon, GuitarIcon, type LucideIcon } from "lucide-react";
import { role, type Role } from "@ensamble/shared";
import { cn } from "@/lib/utils";

const options: { value: Role; title: string; hint: string; icon: LucideIcon }[] = [
  { value: role.enum.musician, title: "Soy músico", hint: "Veo mis eventos, horarios, ropa y mi pago.", icon: GuitarIcon },
  { value: role.enum.admin, title: "Soy administrador", hint: "Organizo la agrupación: eventos, músicos y pagos.", icon: ClipboardListIcon },
];

export function RoleChooser({ value, onChange }: { value: Role | null; onChange: (value: Role) => void }) {
  return (
    <div role="group" aria-label="Tipo de cuenta" className="flex flex-col gap-3">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "flex items-center gap-3.5 rounded-2xl border-2 bg-card p-4 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
            value === option.value ? "border-primary bg-primary/5" : "border-input hover:bg-muted",
          )}
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <option.icon className="size-6" aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="block text-[17px] font-bold">{option.title}</span>
            <span className="block text-sm text-muted-foreground">{option.hint}</span>
          </span>
          <ChevronRightIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
