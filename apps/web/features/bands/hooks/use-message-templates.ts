import { useRef, useState } from "react";
import { appendLine, DEFAULT_MESSAGES, insertText, messageTemplatesSchema, type MessageTemplates, type MessageVariable } from "@ensamble/shared";
import { useAutosave } from "@/hooks/use-autosave";
import type { Audience } from "../message-variables";
import type { SaveSection } from "../save-section";

/** Las dos plantillas, su guardado y dónde se inserta una variable. */
export function useMessageTemplates(initial: MessageTemplates, onSave: SaveSection) {
  const [templates, setTemplates] = useState(initial);
  const { status, errors, change, retry } = useAutosave<MessageTemplates>(messageTemplatesSchema, (valid) => onSave("messages", valid));
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  // Si la persona ya puso el cursor en el campo que está a la vista
  const hasCursor = useRef(false);

  function replace(next: MessageTemplates, immediate: boolean) {
    setTemplates(next);
    change(next, immediate);
  }

  function insert(name: Audience, variable: MessageVariable) {
    const field = fieldRef.current;
    if (!field) return;
    // Sin haber entrado al campo, va al final y en su propio renglón
    const text = `{${variable}}`;
    const result = hasCursor.current ? insertText(templates[name], field.selectionStart, field.selectionEnd, text) : appendLine(templates[name], text);
    replace({ ...templates, [name]: result.text }, true);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(result.cursor, result.cursor);
    });
  }

  return {
    templates,
    status,
    errors,
    retry,
    insert,
    fieldRef,
    rememberCursor: () => {
      hasCursor.current = true;
    },
    /** Al cambiar o esconder el campo */
    forgetCursor: () => {
      hasCursor.current = false;
    },
    write: (name: Audience, value: string) => replace({ ...templates, [name]: value }, false),
    restore: () => replace(DEFAULT_MESSAGES, true),
  };
}
