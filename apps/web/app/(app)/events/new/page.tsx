import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { eventDraftSchema, role as roles } from "@ensamble/shared";
import { homePath } from "@/components/layout/nav-items";
import { PageHeader } from "@/components/layout/page-header";
import { Skeleton } from "@/components/ui/display/skeleton";
import { NewEventScreen } from "@/features/events/components/new-event/new-event-screen";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Nuevo evento" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function NewEventPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
      <NewEvent searchParams={searchParams} />
    </Suspense>
  );
}

async function NewEvent({ searchParams }: { searchParams: SearchParams }) {
  const { role, activeBandId, bandName } = await getSession();
  if (role !== roles.enum.admin) redirect(homePath(role));
  const params = await searchParams;
  const date = eventDraftSchema.shape.date.safeParse(params.date).data;
  const draftId = eventDraftSchema.shape.id.safeParse(params.draft).data;
  // Otro borrador u otra fecha es otra alta: el formulario empieza de nuevo
  return (
    <>
      <PageHeader title="Nuevo evento" />
      <NewEventScreen key={`${draftId}|${date}`} bandId={activeBandId} bandName={bandName} date={date} draftId={draftId} />
    </>
  );
}
