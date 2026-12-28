import { describe, expect, it } from "vitest";
import { errorsByField } from "./form-errors";
import { normalizeText } from "./text";

describe("utilidades", () => {
  it("normaliza acentos, mayúsculas y espacios", () => {
    expect(normalizeText("  Bajo   Séxto ")).toBe("bajo sexto");
  });

  it("deja el primer mensaje de cada campo", () => {
    const issues = [{ path: ["name"], message: "uno" }, { path: ["name"], message: "dos" }, { path: [], message: "general" }];
    expect(errorsByField(issues)).toEqual({ name: "uno", root: "general" });
  });
});
