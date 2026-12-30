import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { role as roles } from "@ensamble/shared";
import { homePath } from "@/components/layout/nav-items";
import { Skeleton } from "@/components/ui/display/skeleton";
import { EventScreen } from "@/features/events/components/detail/event-screen";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Detalle del evento" };

type Params = Promise<{ eventId: string }>;

export default function EventPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
      <Event params={params} />
    </Suspense>
  );
}

async function Event({ params }: { params: Params }) {
  const { role, activeBandId, bandName } = await getSession();
  if (role !== roles.enum.admin) redirect(homePath(role));
  const { eventId } = await params;
  return <EventScreen key={eventId} id={eventId} bandId={activeBandId} bandName={bandName} />;
}
