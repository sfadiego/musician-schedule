import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { role as roles } from "@ensamble/shared";
import { homePath } from "@/components/layout/nav-items";
import { PageHeader } from "@/components/layout/page-header";
import { Skeleton } from "@/components/ui/display/skeleton";
import { getDashboard } from "@/features/events/api";
import { DashboardOverview } from "@/features/events/components/dashboard-overview";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Inicio" };

/** "Próximos" depende de la hora de la visita, no de la del prerenderizado. */
async function Dashboard() {
  await connection();
  return <DashboardOverview summary={await getDashboard(new Date())} />;
}

export default async function DashboardPage() {
  // Al músico no se le muestran cobros ni caja
  const { role } = await getSession();
  if (role !== roles.enum.admin) redirect(homePath(role));

  return (
    <>
      <PageHeader title="Inicio" />
      <Suspense fallback={<Skeleton className="h-96 rounded-2xl" />}>
        <Dashboard />
      </Suspense>
    </>
  );
}
