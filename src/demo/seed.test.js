import { describe, it, expect } from "vitest";
import { seed } from "./seed";

describe("demo seed", () => {
  it("keeps product totals consistent with their lots", () => {
    for (const p of seed.productos) {
      const lots = [...seed.cajas, ...seed.piso, ...seed.suelto].filter((l) => l.producto_id === p.id);
      expect(p.cantidad).toBe(lots.reduce((s, l) => s + l.cantidad, 0));
    }
  });

  it("only marks racks as occupied when a box is stored in them", () => {
    const used = new Set(seed.cajas.map((c) => c.rack_id));
    for (const r of seed.racks) expect(r.ocupado).toBe(used.has(r.id));
  });

  it("links every app user to an auth account", () => {
    const ids = new Set(seed.auth_users.map((u) => u.id));
    expect(seed.usuarios.every((u) => ids.has(u.id_auth))).toBe(true);
  });
});
