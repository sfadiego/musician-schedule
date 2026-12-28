"use client";

import { ChipButton } from "@/components/ui/actions/chip-button";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { CheckboxField } from "@/components/ui/forms/checkbox-field";
import { TextField } from "@/components/ui/forms/text-field";
import { isSameName, normalizeText } from "@ensamble/shared";
import { useForm } from "./event-form-context";
import { NewClientDialog } from "./new-client-dialog";

const MAX_SUGGESTIONS = 4;

export function ClientSection() {
  const { draft, update, clients, writeClient } = useForm();
  const text = normalizeText(draft.client);
  const known = clients.some((client) => isSameName(client.name, draft.client));
  const suggestions = text && !known ? clients.filter((client) => normalizeText(client.name).includes(text)).slice(0, MAX_SUGGESTIONS) : [];

  return (
    <SettingsSection id="cliente" title="Cliente">
      <div className="flex flex-col gap-1">
        <TextField id="event-client" label="Nombre del cliente" placeholder="Escribe para buscar" autoComplete="off" value={draft.client} onChange={(event) => writeClient(event.target.value)} />
        {text && !known && (
          <div role="group" aria-label="Sugerencias de clientes" className="flex flex-wrap gap-x-1.5">
            {suggestions.map((client) => (
              <ChipButton key={client.id} onClick={() => writeClient(client.name)}>
                {client.name}
              </ChipButton>
            ))}
            <NewClientDialog />
          </div>
        )}
      </div>
      <div>
        <CheckboxField label="Cliente de confianza (verificado)" checked={draft.trusted} onChange={(trusted) => update({ trusted })} />
        <CheckboxField label="Requiere factura" checked={draft.needsInvoice} onChange={(needsInvoice) => update({ needsInvoice })} />
      </div>
    </SettingsSection>
  );
}
