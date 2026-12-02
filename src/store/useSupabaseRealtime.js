import { useEffect } from "react";
import { supabase } from "../api/client";
import { useQueryClient } from "@tanstack/react-query";

/**
 * Which cached queries depend on each table. When a row changes we refresh
 * the screens that show it, instead of making the user reload the page.
 */
const QUERIES_BY_TABLE = {
  productos: [["mostrar productos"], ["cajas producto"]],
  cajas: [["cajas producto"], ["mostrar productos"], ["mostrar racks"]],
  piso: [["cajas producto"], ["mostrar productos"], ["mostrar piso"]],
  suelto: [["cajas producto"], ["mostrar productos"]],
  racks: [["mostrar racks"]],
  ventas: [["mostrar ventas"]],
  detalle_ventas: [["detalle venta"], ["mostrar ventas"]],
};

export function useSupabaseRealtime(tablas = []) {
  const queryClient = useQueryClient();
  // Join to a string so a new array literal on every render doesn't resubscribe.
  const key = tablas.join(",");

  useEffect(() => {
    const canales = key.split(",").filter(Boolean).map((tabla) =>
      supabase
        .channel(`realtime:${tabla}`)
        .on("postgres_changes", { event: "*", schema: "public", table: tabla }, () => {
          const queries = QUERIES_BY_TABLE[tabla] ?? [[tabla]];
          queries.forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
        })
        .subscribe()
    );

    return () => {
      canales.forEach((canal) => canal.unsubscribe());
    };
  }, [key, queryClient]);
}
