import { describe, it, expect } from "vitest";
import { planLine, orderStatus, lineStatus } from "./fulfillment";

const lot = (id, cantidad, fecha_caducidad, extra = {}) => ({ id, cantidad, fecha_caducidad, ...extra });

describe("planLine", () => {
  it("covers the line with floor stock only when there is enough", () => {
    const plan = planLine({ cantidad: 15, escaneado: 0 }, { piso: [lot(1, 15, "2030-01-01")] });
    expect(plan.status).toBe("completado");
    expect(plan.breakdown).toEqual({ piso: 15, suelto: 0, cajas: 0 });
    expect(plan.emptied).toBe(1);
  });

  it("falls back from floor to loose units", () => {
    const plan = planLine(
      { cantidad: 15, escaneado: 0 },
      { piso: [lot(1, 5, "2030-01-01")], suelto: [lot(2, 10, "2030-02-01")] },
    );
    expect(plan.breakdown).toEqual({ piso: 5, suelto: 10, cajas: 0 });
    expect(plan.missing).toBe(0);
  });

  it("takes from rack boxes last and releases the rack when it empties", () => {
    const plan = planLine(
      { cantidad: 20, escaneado: 0 },
      {
        piso: [lot(1, 2, "2030-01-01")],
        suelto: [lot(2, 3, "2030-01-01")],
        cajas: [lot(3, 15, "2030-01-01", { rack_id: 9 })],
      },
      { 9: { codigo_rack: "ALV-A1-1" } },
    );
    expect(plan.status).toBe("completado");
    expect(plan.releasedRacks).toEqual([9]);
    expect(plan.movements.at(-1)).toMatchObject({ origen: "cajas", rack: "ALV-A1-1", cantidad: 15 });
  });

  it("keeps a rack occupied while another box in it still has product", () => {
    const plan = planLine(
      { cantidad: 5, escaneado: 0 },
      { cajas: [lot(1, 5, "2030-01-01", { rack_id: 4 }), lot(2, 10, "2030-06-01", { rack_id: 4 })] },
    );
    expect(plan.releasedRacks).toEqual([]);
  });

  it("uses the lot that expires first (FEFO)", () => {
    const plan = planLine(
      { cantidad: 4, escaneado: 0 },
      { piso: [lot(1, 10, "2031-01-01"), lot(2, 10, "2030-01-01")] },
    );
    expect(plan.takes[0]).toMatchObject({ id: 2, take: 4, left: 6 });
  });

  it("reports what is missing when stock runs out", () => {
    const plan = planLine({ cantidad: 10, escaneado: 0 }, { piso: [lot(1, 3, "2030-01-01")] });
    expect(plan.status).toBe("en_progreso");
    expect(plan.missing).toBe(7);
  });

  it("only fulfills what is still pending", () => {
    const plan = planLine({ cantidad: 10, escaneado: 6 }, { piso: [lot(1, 50, "2030-01-01")] });
    expect(plan.taken).toBe(4);
    expect(plan.covered).toBe(10);
  });
});

describe("status helpers", () => {
  it("derives line status from the covered amount", () => {
    expect(lineStatus(0, 5)).toBe("incompleto");
    expect(lineStatus(2, 5)).toBe("en_progreso");
    expect(lineStatus(5, 5)).toBe("completado");
  });

  it("derives order status from its lines and never touches returns", () => {
    const lines = (...e) => e.map((estado) => ({ estado }));
    expect(orderStatus("incompleto", lines("completado", "completado"))).toBe("completado");
    expect(orderStatus("incompleto", lines("completado", "incompleto"))).toBe("en_progreso");
    expect(orderStatus("incompleto", lines("incompleto"))).toBe("incompleto");
    expect(orderStatus("Devolucion", lines("completado"))).toBe("Devolucion");
  });
});
