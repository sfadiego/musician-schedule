import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  icon: LucideIcon;
  value: string;
  label: string;
  /** Ámbar: falta algo */
  warn?: boolean;
  /** Dato de ejemplo: icono y cifra atenuados (la etiqueta se mantiene legible) */
  sample?: boolean;
};

/** Indicador: icono, cifra grande y su etiqueta. Va dentro de un `<ul>`. */
export function StatCard({ icon: Icon, value, label, warn = false, sample = false }: Props) {
  return (
    <li className={cn("rounded-2xl border bg-card p-4", warn && "border-warning/30 bg-warning-muted text-warning")}>
      <Icon className={cn("size-5", warn ? "text-warning" : "text-primary", sample && "opacity-55")} aria-hidden="true" />
      <span className={cn("mt-1 block text-[28px] leading-tight font-extrabold tabular-nums", sample && "opacity-55")}>{value}</span>
      <span className={cn("block text-[13px]", warn ? "text-warning" : "text-muted-foreground")}>{label}</span>
    </li>
  );
}
