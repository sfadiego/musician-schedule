import type { Metadata } from "next";
import { role as roles } from "@ensamble/shared";
import { PageHeader } from "@/components/layout/page-header";
import { GroupHeading } from "@/components/ui/display/group-heading";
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
          <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2">
            <GroupHeading className="mt-0 lg:col-span-2 lg:row-start-1">Tu cuenta</GroupHeading>
            <div className="flex min-w-0 flex-col *:grow lg:col-start-1 lg:row-start-2">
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
