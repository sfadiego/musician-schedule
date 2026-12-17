import { CalendarDaysIcon, ReceiptTextIcon, TriangleAlertIcon, WalletIcon } from "lucide-react";
import type { DashboardSummary } from "@ensamble/shared";
import { formatMoney } from "@/lib/format";
import { StatCard } from "./stat-card";

type Props = Pick<DashboardSummary, "upcomingCount" | "receivableCents" | "cashCents" | "pendingDepositCount">;

/** Los cuatro indicadores de Inicio (reglas 2.4). */
export function DashboardStats({ upcomingCount, receivableCents, cashCents, pendingDepositCount }: Props) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard icon={CalendarDaysIcon} value={String(upcomingCount)} label="eventos próximos" />
      <StatCard icon={ReceiptTextIcon} value={formatMoney(receivableCents)} label="por cobrar" />
      <StatCard icon={WalletIcon} value={formatMoney(cashCents)} label="en caja" sample />
      <StatCard icon={TriangleAlertIcon} value={String(pendingDepositCount)} label="anticipo pendiente" warn={pendingDepositCount > 0} />
    </ul>
  );
}
