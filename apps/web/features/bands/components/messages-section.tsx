"use client";

import { useState } from "react";
import { MessageCircleIcon } from "lucide-react";
import { fillMessageTemplate, type MessageTemplates } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ChipButton } from "@/components/ui/actions/chip-button";
import { ExternalButtonLink } from "@/components/ui/actions/button-link";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FieldError } from "@/components/ui/forms/field";
import { SegmentedRadio } from "@/components/ui/forms/segmented-radio";
import { SwitchField } from "@/components/ui/forms/switch";
import { TextareaField } from "@/components/ui/forms/textarea-field";
import { useMessageTemplates } from "../hooks/use-message-templates";
import { audience, audienceOptions, exampleValues, variableLabels, variablesFor, type Audience } from "../message-variables";
import type { SaveSection } from "../save-section";
import { MessagePreview } from "./message-preview";
import { RestoreMessagesDialog } from "./restore-messages-dialog";

/** Dos mensajes por agrupación, sin precios ni pagos (reglas 1.6 y 2.9). Se ve uno a la vez. */
export function MessagesSection({ initial, onSave }: { initial: MessageTemplates; onSave: SaveSection }) {
  const { templates, status, errors, retry, insert, fieldRef, rememberCursor, forgetCursor, write, restore } = useMessageTemplates(initial, onSave);
  const [to, setTo] = useState<Audience>(audience.group);
  const [editing, setEditing] = useState(false);
  // Sin texto no se puede esconder el campo que hay que llenar
  const empty = templates[to].trim() === "";
  const open = editing || empty;
  const message = empty ? "" : fillMessageTemplate(templates[to], exampleValues);
  const current = audienceOptions.find((option) => option.value === to) ?? audienceOptions[0];
  const hidden = audienceOptions.find((option) => option.value !== to && errors[option.value]);

  return (
    <SettingsSection id="mensajes" title="Mensaje de WhatsApp" note="Sin precios ni pagos" status={status} onRetry={retry}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full max-w-80">
          <SegmentedRadio
            label="A quién va dirigido"
            options={audienceOptions}
            value={to}
            onChange={(next) => {
              forgetCursor();
              setTo(next);
            }}
          />
        </div>
        <SwitchField
          label="Editar texto"
          checked={open}
          disabled={empty}
          onChange={(next) => {
            forgetCursor();
            setEditing(next);
          }}
        />
      </div>
      {hidden && (
        <FieldError>
          {hidden.label}: {errors[hidden.value]}
        </FieldError>
      )}
      <div className="flex flex-wrap gap-4">
        {open && (
          <div className="flex min-w-0 flex-1 basis-72 flex-col gap-2">
            <div role="group" aria-label="Insertar variable" className="flex gap-x-1.5 overflow-x-auto md:flex-wrap md:overflow-x-visible">
              {variablesFor(to).map((variable) => (
                <ChipButton key={variable} className="shrink-0 whitespace-nowrap" onClick={() => insert(to, variable)}>
                  + {variableLabels[variable]}
                </ChipButton>
              ))}
            </div>
            <TextareaField
              key={to}
              id={`message-${to}`}
              ref={fieldRef}
              label={current.fieldLabel}
              rows={8}
              grow
              value={templates[to]}
              onChange={(event) => {
                // Quien escribe está editando: el campo no debe cerrarse al dejar de estar vacío
                setEditing(true);
                write(to, event.target.value);
              }}
              onFocus={rememberCursor}
              error={errors[to]}
            />
          </div>
        )}
        <MessagePreview message={message} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {empty ? (
          <Button type="button" disabled>
            <MessageCircleIcon />
            Probar en WhatsApp
          </Button>
        ) : (
          <ExternalButtonLink href={`https://wa.me/?text=${encodeURIComponent(message)}`}>
            <MessageCircleIcon />
            Probar en WhatsApp
          </ExternalButtonLink>
        )}
        {open && <RestoreMessagesDialog onRestore={restore} />}
      </div>
    </SettingsSection>
  );
}
