import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/actions/button";

/** Una sección no pudo cargar sus datos. */
export function LoadFailure({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-4">
      <p className="text-sm text-destructive">{message}</p>
      <Button type="button" variant="outline" onClick={onRetry}>
        <RefreshCw />
        Reintentar
      </Button>
    </div>
  );
}
