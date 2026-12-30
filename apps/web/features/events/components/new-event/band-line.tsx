import type { BandFormat, BandSettings } from "@ensamble/shared";
import { Badge } from "@/components/ui/display/badge";
import { BandAvatar } from "@/features/bands/components/band-avatar";
import { formatLabels } from "@/features/bands/format-labels";

type Props = Pick<BandSettings, "identity" | "logo"> & {
  format?: BandFormat;
  /** El selector de agrupación, si hay más de una para elegir; ocupa el lugar del nombre */
  switcher?: React.ReactNode;
};

/** Con qué agrupación se está creando el evento y en qué formato. */
export function BandLine({ identity, logo, format, switcher }: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <BandAvatar name={identity.name} logo={logo} className="size-8 text-xs" />
      {switcher ?? (
        <p className="min-w-0 font-semibold wrap-anywhere">
          <span className="sr-only">Agrupación: </span>
          {identity.name}
        </p>
      )}
      {format && <Badge variant="neutral">{formatLabels[format]}</Badge>}
    </div>
  );
}
