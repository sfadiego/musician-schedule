"use client";

import { ErrorScreen } from "@/components/layout/error-screen";

// Cubre los errores fuera del marco de la app (inicio de sesión, registro) y los del propio marco
export default function RootError({ retry }: { retry: () => void }) {
  return (
    <main className="px-4">
      <ErrorScreen onRetry={retry} />
    </main>
  );
}
