import { cn } from "@/lib/utils";

/** Ficha pequeña que se toca. Se ve chica, pero su área táctil es de 44 px. */
export function ChipButton({ className, children, ...props }: React.ComponentProps<"button">) {
  return (
    <button type="button" className={cn("group min-h-11 min-w-11 outline-none", className)} {...props}>
      <span className="inline-block rounded-full bg-secondary px-3 py-1 text-[13px] font-semibold text-secondary-foreground group-focus-visible:ring-3 group-focus-visible:ring-ring/50">{children}</span>
    </button>
  );
}
