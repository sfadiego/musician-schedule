import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = { name: string; logo: string | null; className?: string };

/** Logotipo de la agrupación; sin él, sus iniciales (o un icono si aún no tiene nombre). Decorativo: el nombre va escrito al lado. */
export function BandAvatar({ name, logo, className }: Props) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

  return (
    <span aria-hidden="true" className={cn("relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl font-bold", logo ? "border bg-card" : "bg-secondary text-secondary-foreground", className)}>
      {logo ? <Image src={logo} alt="" fill unoptimized className="object-contain" /> : initials || <ImageIcon className="size-5" />}
    </span>
  );
}
