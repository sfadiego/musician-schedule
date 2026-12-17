import type { Metadata } from "next";
import { Placeholder } from "@/components/layout/placeholder";
import { NewEventButton } from "@/features/events/components/new-event-button";

export const metadata: Metadata = { title: "Agenda" };

export default function CalendarPage() {
  return <Placeholder title="Agenda" rules="2.5" actions={<NewEventButton />} />;
}
