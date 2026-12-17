"use client";

import { ErrorScreen } from "@/components/layout/error-screen";

// Dentro de la app: conserva el menú
export default function AppError({ retry }: { retry: () => void }) {
  return <ErrorScreen onRetry={retry} />;
}
