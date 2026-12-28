import { CircleAlertIcon, CircleCheckIcon, CircleMinusIcon, ClockIcon, FlagIcon, HandCoinsIcon, HourglassIcon, PencilIcon, TriangleAlertIcon, XCircleIcon, type LucideIcon } from "lucide-react";
import { type currentStatusOf, depositStatus, eventStatus, type DepositStatus, type EventSummary } from "@ensamble/shared";
import { Badge } from "@/components/ui/display/badge";
import { statusLabels } from "../status-labels";

// Un significado por color: verde = confirmado, ámbar = falta algo, rojo = choque, gris = neutro
type Tag = { label: string; icon: LucideIcon; variant: "success" | "warning" | "destructive" | "neutral" };

type CurrentStatus = ReturnType<typeof currentStatusOf>;

const statusTags: Record<CurrentStatus, Tag> = {
  to_close: { label: statusLabels.to_close, icon: HourglassIcon, variant: "warning" },
  [eventStatus.enum.quoted]: { label: statusLabels.quoted, icon: ClockIcon, variant: "neutral" },
  [eventStatus.enum.held]: { label: statusLabels.held, icon: ClockIcon, variant: "neutral" },
  [eventStatus.enum.confirmed]: { label: statusLabels.confirmed, icon: CircleCheckIcon, variant: "success" },
  [eventStatus.enum.completed]: { label: statusLabels.completed, icon: FlagIcon, variant: "neutral" },
  [eventStatus.enum.cancelled]: { label: statusLabels.cancelled, icon: XCircleIcon, variant: "neutral" },
};

const depositTags: Record<DepositStatus, Tag> = {
  [depositStatus.enum.pending]: { label: "Anticipo pendiente", icon: CircleAlertIcon, variant: "warning" },
  [depositStatus.enum.paid]: { label: "Con anticipo", icon: HandCoinsIcon, variant: "neutral" },
  [depositStatus.enum.not_required]: { label: "Sin anticipo", icon: CircleMinusIcon, variant: "neutral" },
};

const draftTag: Tag = { label: statusLabels.draft, icon: PencilIcon, variant: "neutral" };
const clashTag: Tag = { label: "Choque", icon: TriangleAlertIcon, variant: "destructive" };

type Props = Pick<EventSummary, "depositStatus" | "isDraft" | "hasClash"> & { status: CurrentStatus };

export function EventTags({ status, depositStatus: deposit, isDraft, hasClash }: Props) {
  // Un borrador no tiene todavía un estado que anunciar: no se ha enviado ni publicado nada
  const tags = [...(hasClash ? [clashTag] : []), isDraft ? draftTag : statusTags[status], depositTags[deposit]];
  return (
    <span className="mt-1.5 flex flex-wrap gap-1.5">
      {tags.map(({ label, icon: Icon, variant }) => (
        <Badge key={label} variant={variant}>
          <Icon data-icon="inline-start" aria-hidden="true" />
          {label}
        </Badge>
      ))}
    </span>
  );
}
