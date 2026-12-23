import { useRef, useState } from "react";
import { DEFAULT_MESSAGES, insertText, messageTemplatesSchema, type MessageTemplates, type MessageVariable } from "@ensamble/shared";
import { useAutosave } from "@/hooks/use-autosave";
import type { SaveSection } from "../save-section";

type Name = keyof MessageTemplates;

/** Las dos plantillas, su guardado y en cuál y dónde se inserta una variable. */
export function useMessageTemplates(initial: MessageTemplates, onSave: SaveSection) {
  const [templates, setTemplates] = useState(initial);
  const { status, errors, change, retry } = useAutosave<MessageTemplates>(messageTemplatesSchema, (valid) => onSave("messages", valid));
  const groupRef = useRef<HTMLTextAreaElement>(null);
  const musicianRef = useRef<HTMLTextAreaElement>(null);
  // La última plantilla donde estuvo el cursor
  const lastFocused = useRef<Name | null>(null);

  function replace(next: MessageTemplates, immediate: boolean) {
    setTemplates(next);
    change(next, immediate);
  }

  function insert(variable: MessageVariable) {
    const name = lastFocused.current ?? "group";
    const field = (name === "group" ? groupRef : musicianRef).current;
    if (!field) return;
    // Sin haber entrado a ninguna plantilla, va al final
    const { length } = templates[name];
    const [start, end] = lastFocused.current ? [field.selectionStart, field.selectionEnd] : [length, length];
    const result = insertText(templates[name], start, end, `{${variable}}`);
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
    groupRef,
    musicianRef,
    focus: (name: Name) => {
      lastFocused.current = name;
    },
    write: (name: Name, value: string) => replace({ ...templates, [name]: value }, false),
    restore: () => replace(DEFAULT_MESSAGES, true),
  };
}
