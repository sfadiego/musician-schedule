"use client";

import { BellIcon } from "lucide-react";
import { Button } from "@/components/ui/actions/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/overlays/popover";

type Props = {
  count: number;
  /** El globo es rojo si hay un choque de horario */
  hasClash?: boolean;
  title?: string;
  children?: React.ReactNode;
};

export function NotificationBell({ count, hasClash = false, title = "Avisos", children }: Props) {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="outline" size="icon" className="relative" aria-label={`Notificaciones: ${count}`} />}
      >
        <BellIcon />
        {count > 0 && (
          <span
            className={`absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full text-[11px] font-bold ${
              hasClash ? "bg-destructive text-white" : "bg-warning-muted text-warning"
            }`}
          >
            {count}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="max-h-[70vh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto">
        <PopoverTitle>{title}</PopoverTitle>
        {count > 0 ? children : <p className="text-muted-foreground">Nada pendiente.</p>}
      </PopoverContent>
    </Popover>
  );
}
