"use client";

import { useCallback } from "react";
import type { Role } from "@ensamble/shared";
import { LoadFailure } from "@/components/ui/display/load-failure";
import { Skeleton } from "@/components/ui/display/skeleton";
import { useFreshData } from "@/hooks/use-fresh-data";
import { getMyData } from "../api";
import { MyDataForm } from "./my-data-form";

/** Datos propios de Perfil, para ambos roles (reglas 2.9). */
export function MyDataSection({ current }: { current: Role }) {
  const load = useCallback(() => getMyData(current), [current]);
  const { data, failed, reload } = useFreshData(load);

  if (failed) return <LoadFailure message="No pudimos cargar tus datos." onRetry={reload} />;
  if (!data) return <Skeleton className="h-80 w-full rounded-2xl" />;
  return <MyDataForm current={current} initial={data} />;
}
