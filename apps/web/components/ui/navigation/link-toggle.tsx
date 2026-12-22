import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/actions/button-link";

type Option = { value: string; label: string; href: string; icon?: LucideIcon };
type Props = { label: string; options: Option[]; value: string };

/** Control segmentado que alterna entre opciones (p. ej. calendario y lista) con enlaces; la opción activa lleva `aria-current` y se ve como pastilla blanca. */
export function LinkToggle({ label, options, value }: Props) {
  return (
    <nav aria-label={label} className="flex w-full gap-0.5 rounded-xl bg-muted p-[3px] md:w-fit">
      {options.map(({ icon: Icon, ...option }) => (
        <ButtonLink
          key={option.value}
          href={option.href}
          aria-current={option.value === value ? "page" : undefined}
          variant="ghost"
          className="h-11 flex-1 rounded-lg text-muted-foreground hover:text-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm md:h-[30px] md:flex-none"
        >
          {Icon && <Icon />}
          {option.label}
        </ButtonLink>
      ))}
    </nav>
  );
}
