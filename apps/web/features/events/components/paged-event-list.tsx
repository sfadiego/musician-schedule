import type { EventPage } from "@ensamble/shared";
import { LoadMoreList } from "@/components/ui/display/load-more-list";
import type { LoadMorePage } from "@/hooks/use-load-more";
import { EventItem } from "./event-item";

type Props = {
  /** Primer bloque y cuántos faltan */
  first: EventPage;
  /** Texto cuando no hay eventos */
  empty: string;
  /** Ver `EventCard` */
  activeBandId?: string;
  /** Pide el bloque que sigue después de `offset` eventos */
  loadMore: (offset: number) => Promise<LoadMorePage>;
  /** Al cambiar, la lista vuelve al primer bloque */
  resetKey: string;
};

/** Lista de eventos con "Cargar más". Sin eventos, dice `empty`. */
export function PagedEventList({ first, empty, activeBandId, loadMore, resetKey }: Props) {
  if (first.events.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  const items = first.events.map((event) => ({ id: event.id, node: <EventItem event={event} activeBandId={activeBandId} /> }));
  // Si se borra un evento cambia lo que hay, y la lista vuelve al primer bloque
  const key = `${resetKey}|${items.map((item) => item.id).join()}|${first.remaining}`;
  return <LoadMoreList key={key} first={{ items, remaining: first.remaining }} loadMore={loadMore} itemName={{ singular: "evento", plural: "eventos" }} />;
}
