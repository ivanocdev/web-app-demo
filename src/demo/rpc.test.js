import { describe, it, expect } from "vitest";
import { createDemoClient } from "./demo-db";
import { rpc } from "./rpc";

const seed = () => ({
  productos: [{ id: 1, codigo: 100, nombre: "Néctar de mango 1 L", cantidad: 20, cajas: 3 }],
  racks: [{ id: 7, codigo_rack: "FRU-A1-1", ocupado: true }],
  piso: [{ id: 1, producto_id: 1, cantidad: 2, fecha_caducidad: "2030-01-01" }],
  suelto: [{ id: 2, producto_id: 1, cantidad: 3, fecha_caducidad: "2030-01-01" }],
  cajas: [{ id: 3, producto_id: 1, cantidad: 15, rack_id: 7, fecha_caducidad: "2030-01-01" }],
  ventas: [{ id: 1, estado: "incompleto" }, { id: 2, estado: "Devolucion" }],
  detalle_ventas: [{ id: 1, venta_id: 1, producto_id: 1, cantidad: 20, escaneado: 0, estado: "incompleto" }],
});

const client = () => createDemoClient({ seed: seed(), rpc, latency: [0, 0] });

describe("fn_surtir_venta (demo)", () => {
  it("fulfills the order, updates stock and frees the rack", async () => {
    const db = client();
    const { data, error } = await db.rpc("fn_surtir_venta", { p_venta_id: 1 });
    expect(error).toBeNull();
    expect(data.estado_venta).toBe("completado");
    expect(data.faltantes).toEqual([]);

    const { data: rack } = await db.from("racks").select("ocupado").eq("id", 7).single();
    expect(rack.ocupado).toBe(false);
    const { data: producto } = await db.from("productos").select("cantidad, cajas").eq("id", 1).single();
    expect(producto).toEqual({ cantidad: 0, cajas: 0 });
  });

  it("refuses to fulfill a returned order", async () => {
    const { error } = await client().rpc("fn_surtir_venta", { p_venta_id: 2 });
    expect(error.message).toMatch(/Devolucion/);
  });
});
