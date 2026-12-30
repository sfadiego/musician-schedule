import { cn } from "@/lib/utils";

/** Ficha pequeña que se toca. Se ve chica, pero su área táctil es de 44 px. */
export function ChipButton({ className, children, tone = "accent", ...props }: React.ComponentProps<"button"> & { tone?: "accent" | "neutral" }) {
  return (
    <button type="button" className={cn("group min-h-11 min-w-11 outline-none", className)} {...props}>
      <span
        className={cn(
          "inline-block rounded-full group-focus-visible:ring-3 group-focus-visible:ring-ring/50",
          tone === "accent" ? "bg-secondary px-3 py-1 text-[13px] font-semibold text-secondary-foreground" : "bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground group-hover:bg-secondary group-hover:text-secondary-foreground",
        )}
      >
        {children}
      </span>
    </button>
  );
}
