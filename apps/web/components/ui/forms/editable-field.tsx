"use client";

import { useState } from "react";
import { TextField } from "@/components/ui/forms/text-field";

type Props = Omit<React.ComponentProps<typeof TextField>, "value" | "onChange" | "onBlur"> & {
  /** Lo que se muestra mientras no se está escribiendo */
  value: string;
  onWrite: (text: string) => void;
};

/**
 * Campo con un valor calculado que se puede escribir a mano. Mientras se escribe conserva el texto tal cual
 * (aunque quede vacío); al salir vuelve a mostrar el valor que corresponda.
 */
export function EditableField({ value, onWrite, ...props }: Props) {
  const [text, setText] = useState<string | null>(null);
  return (
    <TextField
      {...props}
      value={text ?? value}
      onChange={(event) => {
        setText(event.target.value);
        onWrite(event.target.value);
      }}
      onBlur={() => setText(null)}
    />
  );
}
