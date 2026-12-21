import Link from "next/link";
import { connection } from "next/server";
import { agendaQuery } from "@ensamble/shared";
import { MessageScreen } from "@/components/layout/message-screen";
import { buttonVariants } from "@/components/ui/actions/button";
import { Skeleton } from "@/components/ui/display/skeleton";
import { agendaHref } from "../agenda-url";
import { getSession } from "@/server/auth/session";
import { getAgenda } from "../api";
import { AgendaView } from "./agenda-view";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Pide la Agenda según la URL. Si falla, avisa y deja reintentar. */
export async function AgendaScreen({ searchParams }: { searchParams: SearchParams }) {
  // "Hoy" se lee en cada visita, no al prerenderizar
  await connection();
  const query = agendaQuery.parse(await searchParams);
  const { activeBandId } = await getSession();
  const agenda = await getAgenda(query, new Date(), activeBandId).catch(() => null);
  if (!agenda) {
    return (
      <MessageScreen role="status" heading="h2" title="No pudimos cargar la agenda" description="Revisa tu conexión e inténtalo de nuevo.">
        <Link href={agendaHref(query)} className={buttonVariants()}>
          Reintentar
        </Link>
      </MessageScreen>
    );
  }
  return <AgendaView query={query} agenda={agenda} />;
}

export function AgendaSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-11 w-2/3" />
      <Skeleton className="h-28 rounded-2xl" />
      <Skeleton className="h-28 rounded-2xl" />
    </div>
  );
}
