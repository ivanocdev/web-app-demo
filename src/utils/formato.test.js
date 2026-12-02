import { describe, expect, it } from "vitest";
import { claveEstado, etiquetaEstado, formatearFecha } from "./formato";

describe("formato", () => {
  it("labels statuses", () => {
    expect(etiquetaEstado("en_progreso")).toBe("En progreso");
    expect(etiquetaEstado("Devolucion")).toBe("Devolución");
    expect(etiquetaEstado("ACTIVO")).toBe("Activo");
    expect(etiquetaEstado(null, "Incompleto")).toBe("Incompleto");
    expect(claveEstado("Devolucion")).toBe("devolucion");
  });

  it("formats plain dates without shifting the day", () => {
    expect(formatearFecha("2027-05-24")).toBe("24 may 2027");
  });

  it("handles empty or invalid values", () => {
    expect(formatearFecha(null)).toBe("-");
    expect(formatearFecha("no es fecha")).toBe("-");
  });
});
