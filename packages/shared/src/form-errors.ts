import type { z } from "zod";

/** Un esquema de Zod que valida un `T` */
export type Schema<T> = z.ZodType<T>;

/** Lo que interesa de un problema de Zod */
export type Issue = { path: PropertyKey[]; message: string };

/** Primer mensaje de cada campo; `root` cuando el dato no tiene campos */
export function errorsByField(issues: Issue[]): Partial<Record<string, string>> {
  const errors: Partial<Record<string, string>> = {};
  for (const issue of issues) errors[String(issue.path[0] ?? "root")] ??= issue.message;
  return errors;
}
