import type { Metadata } from "next";
import { Placeholder } from "@/components/layout/placeholder";

export const metadata: Metadata = { title: "Nuevo evento" };

export default function NewEventPage() {
  return <Placeholder title="Nuevo evento" rules="2.6" />;
}
