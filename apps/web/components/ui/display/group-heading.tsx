import { cn } from "@/lib/utils";

/** Rótulo discreto que separa grupos de tarjetas. */
export function GroupHeading({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("mt-2 flex items-center gap-3", className)}>
      <h2 className="min-w-0 text-sm font-semibold break-words text-muted-foreground">{children}</h2>
      <span aria-hidden="true" className="h-px min-w-6 flex-1 bg-border" />
    </div>
  );
}
