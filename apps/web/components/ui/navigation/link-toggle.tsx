import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/actions/button";

type Option = { value: string; label: string; href: string; icon?: LucideIcon };
type Props = { label: string; options: Option[]; value: string };

/** Alterna entre opciones (p. ej. calendario y lista) con enlaces; la opción activa lleva `aria-current`. */
export function LinkToggle({ label, options, value }: Props) {
  return (
    <nav aria-label={label} className="flex gap-1.5">
      {options.map(({ icon: Icon, ...option }) => (
        <Link key={option.value} href={option.href} aria-current={option.value === value ? "page" : undefined} className={buttonVariants({ variant: option.value === value ? "default" : "outline" })}>
          {Icon && <Icon />}
          {option.label}
        </Link>
      ))}
    </nav>
  );
}
