import type { Metadata } from "next";
import { Placeholder } from "@/components/layout/placeholder";
import { PageHeader } from "@/components/layout/page-header";
import { NoBandNotice } from "@/features/bands/components/no-band-notice";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Mis eventos" };

export default async function MyEventsPage() {
  const { hasBand } = await getSession();
  if (hasBand) return <Placeholder title="Mis eventos" rules="2.10" />;
  return (
    <>
      <PageHeader title="Mis eventos" />
      <NoBandNotice />
    </>
  );
}
