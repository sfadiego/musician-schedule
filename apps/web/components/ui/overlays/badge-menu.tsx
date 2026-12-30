"use client";

import type { VariantProps } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";
import { Badge, badgeVariants } from "@/components/ui/display/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "./dropdown-menu";

type Option<T extends string> = { value: T; label: string; variant: VariantProps<typeof badgeVariants>["variant"]; disabled?: boolean };
type Props<T extends string> = { label: string; options: Option<T>[]; value: T; disabled?: boolean; onChange: (value: T) => void };

/** Etiqueta de estado que, al tocarla, abre las opciones para cambiarlo. */
export function BadgeMenu<T extends string>({ label, options, value, disabled, onChange }: Props<T>) {
  const current = options.find((option) => option.value === value);
  return (
    <DropdownMenu>
      {/* El área táctil mide 44 px aunque la etiqueta se vea chica */}
      <DropdownMenuTrigger aria-label={`${label}: ${current?.label}`} disabled={disabled} className="group flex min-h-11 min-w-11 items-center justify-end rounded-lg outline-none disabled:opacity-50">
        <Badge variant={current?.variant} className="h-7 gap-1.5 px-3 text-sm group-focus-visible:ring-3 group-focus-visible:ring-ring/50">
          {current?.label}
          <ChevronDownIcon aria-hidden />
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" aria-label={label} className="w-auto min-w-48">
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value} disabled={option.disabled} closeOnClick className="min-h-11 px-3 pr-9">
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
