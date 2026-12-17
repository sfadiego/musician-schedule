import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { role as roles } from "@ensamble/shared";
import { homePath } from "@/components/layout/nav-items";
import { PageHeader } from "@/components/layout/page-header";
import { getDashboard } from "@/features/events/api";
import { DashboardOverview } from "@/features/events/components/dashboard-overview";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Inicio" };

export default async function DashboardPage() {
  // Al músico no se le muestran cobros ni caja
  const { role } = await getSession();
  if (role !== roles.enum.admin) redirect(homePath(role));

  return (
    <>
      <PageHeader title="Inicio" />
      <DashboardOverview summary={await getDashboard()} />
    </>
  );
}
