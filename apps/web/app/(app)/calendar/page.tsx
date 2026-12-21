import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { role as roles } from "@ensamble/shared";
import { homePath } from "@/components/layout/nav-items";
import { PageHeader } from "@/components/layout/page-header";
import { AgendaScreen, AgendaSkeleton } from "@/features/events/components/agenda-screen";
import { NewEventButton } from "@/features/events/components/new-event-button";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Agenda" };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  // La agenda es del administrador; al músico se le muestran solo sus eventos
  const { role } = await getSession();
  if (role !== roles.enum.admin) redirect(homePath(role));

  return (
    <>
      <PageHeader title="Agenda" actions={<NewEventButton />} />
      <Suspense fallback={<AgendaSkeleton />}>
        <AgendaScreen searchParams={searchParams} />
      </Suspense>
    </>
  );
}
