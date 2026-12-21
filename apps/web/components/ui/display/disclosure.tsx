import { ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { title: React.ReactNode; defaultOpen?: boolean; className?: string; children: React.ReactNode };

/** Bloque que se pliega y se despliega, con el teclado y sin JavaScript. */
export function Disclosure({ title, defaultOpen, className, children }: Props) {
  return (
    <details open={defaultOpen} className={cn("group rounded-xl border bg-card", className)}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDownIcon className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="border-t p-3">{children}</div>
    </details>
  );
}
