import { MusicIcon } from "lucide-react";

export function Brand() {
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <MusicIcon className="size-5" />
      </span>
      Ensamble
    </span>
  );
}
