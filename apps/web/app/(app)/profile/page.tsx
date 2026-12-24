import type { Metadata } from "next";
import { role as roles } from "@ensamble/shared";
import { PageHeader } from "@/components/layout/page-header";
import { MyDataSection } from "@/features/auth/components/my-data-section";
import { BandSettings } from "@/features/bands/components/band-settings";
import { SectionShortcuts } from "@/features/bands/components/section-shortcuts";
import { getSession } from "@/server/auth/session";

export const metadata: Metadata = { title: "Perfil" };

export default async function ProfilePage() {
  const { role, activeBandId, bandName } = await getSession();

  return (
    <>
      <PageHeader title="Perfil" />
      {role === roles.enum.admin ? (
        <>
          <SectionShortcuts />
          {/* La segunda fila es flexible para que la columna derecha no deje hueco bajo "Mis datos" */}
          <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto] lg:items-start">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <MyDataSection current={role} />
            </div>
            <BandSettings bandId={activeBandId} bandName={bandName} />
          </div>
        </>
      ) : (
        <div className="max-w-xl">
          <MyDataSection current={role} />
        </div>
      )}
    </>
  );
}
