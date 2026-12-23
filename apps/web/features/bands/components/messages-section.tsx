"use client";

import { ShieldCheckIcon } from "lucide-react";
import { messageVariable, type MessageTemplates } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { useMessageTemplates } from "../hooks/use-message-templates";
import { variableLabels } from "../message-variables";
import type { SaveSection } from "../save-section";
import { MessageTemplateField } from "./message-template-field";
import { RestoreMessagesDialog } from "./restore-messages-dialog";

/** Dos mensajes por agrupación, sin precios ni pagos (reglas 1.6). */
export function MessagesSection({ initial, onSave }: { initial: MessageTemplates; onSave: SaveSection }) {
  const { templates, status, errors, retry, insert, groupRef, musicianRef, focus, write, restore } = useMessageTemplates(initial, onSave);

  return (
    <SettingsSection id="mensajes" title="Mensaje de WhatsApp" status={status} onRetry={retry}>
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <ShieldCheckIcon className="size-4" aria-hidden="true" />
        Sin precios ni pagos
      </p>
      <div role="group" aria-label="Insertar variable" className="flex flex-wrap gap-2">
        {messageVariable.options.map((variable) => (
          <Button key={variable} type="button" variant="outline" onClick={() => insert(variable)}>
            {variableLabels[variable]}
          </Button>
        ))}
      </div>
      <MessageTemplateField ref={groupRef} label="Al grupo y detalle del evento" value={templates.group} onChange={(value) => write("group", value)} onFocus={() => focus("group")} error={errors.group} />
      <MessageTemplateField ref={musicianRef} label="Invitación a un músico" value={templates.musician} onChange={(value) => write("musician", value)} onFocus={() => focus("musician")} error={errors.musician} />
      <RestoreMessagesDialog onRestore={restore} />
    </SettingsSection>
  );
}
