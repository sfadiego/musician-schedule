import { CopyButton } from "@/components/ui/actions/copy-button";

export function MessagePreview({ message }: { message: string }) {
  return (
    <figure className="min-w-0 flex-1 basis-72 rounded-lg bg-muted px-3 pb-3 text-sm">
      <figcaption className="flex min-h-11 items-center justify-between gap-2">
        <span className="font-semibold">
          Vista previa <span className="font-normal text-muted-foreground">· evento de ejemplo</span>
        </span>
        <CopyButton text={message} label="Copiar mensaje" />
      </figcaption>
      {message ? <p className="break-words whitespace-pre-wrap">{message}</p> : <p className="text-muted-foreground">Sin texto</p>}
    </figure>
  );
}
