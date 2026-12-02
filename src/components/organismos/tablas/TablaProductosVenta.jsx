import styled from "styled-components";
import { tablaBase } from "../../../styles/tablaBase";
import { claveEstado, etiquetaEstado } from "../../../utils/formato";
import {
  ContentAccionesTabla,
  Paginacion,
  useVentasStore,
  descargarOrdenSurtido,
} from "../../../index";
import Swal from "sweetalert2";

import { useState, useMemo } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";

export function TablaProductosVenta({
  data: rawData,
  ventaId,
  estadoVenta,
  codigoVenta,
  buscador = "",
}) {
  // Hooks must run on every render, so we normalize instead of returning early.
  const data = useMemo(() => rawData ?? [], [rawData]);
  const [columnFilters] = useState([]);

  const { detalleVenta, surtirDetalleVenta } =
    useVentasStore();
  const filas = detalleVenta?.length ? detalleVenta : data;

  function surtir(detalle) {
    Swal.fire({
      title: "¿Surtir este producto?",
      text: "Se descontará inventario de piso, suelto y cajas (en ese orden) para cubrir la cantidad pendiente.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#4F46E5",
      cancelButtonColor: "#667085",
      confirmButtonText: "Sí, surtir",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (!result.isConfirmed) return;

      const resultado = await surtirDetalleVenta(detalle.id, ventaId);
      if (!resultado) return;

      await descargarOrdenSurtido({
        codigoPedido: codigoVenta,
        fecha: new Date(),
        productos: [resultado],
      });

      if (resultado.cantidad_faltante === 0) {
        Swal.fire({
          icon: "success",
          title: "Producto surtido",
          text: "Se cubrió toda la cantidad requerida.",
          timer: 2000,
          showConfirmButton: false,
        });
      } else if (resultado.cantidad_surtida_ahora === 0) {
        Swal.fire({
          icon: "warning",
          title: "Sin stock disponible",
          text: "No hay inventario disponible en piso, suelto ni cajas para este producto.",
        });
      } else {
        Swal.fire({
          icon: "warning",
          title: "Surtido parcial",
          text: `Se cubrieron ${resultado.cantidad_surtida_ahora} unidades. Faltan ${resultado.cantidad_faltante}.`,
        });
      }
    });
  }



  const columns = [
    {
      accessorKey: "productos.codigo",
      meta: { className: "secundario" },
      header: "Código",
      cell: (info) => <span>{info.getValue()}</span>,
      enableColumnFilter: true,
      filterFn: (row, columnId, filterStatuses) => {
        if (filterStatuses.length === 0) return true;
        const status = row.getValue(columnId);
        return filterStatuses.includes(status?.id);
      },
    },
    {
      accessorKey: "productos.nombre",
      header: "NOMBRE",
      cell: (info) => <span>{info.getValue()}</span>,
      enableColumnFilter: true,
      filterFn: (row, columnId, filterStatuses) => {
        if (filterStatuses.length === 0) return true;
        const status = row.getValue(columnId);
        return filterStatuses.includes(status?.id);
      },
    },
    {
      accessorKey: "cantidad",
      meta: { className: "centro" },
      header: "CANTIDAD",
      cell: (info) => <span>{info.getValue()}</span>,
      enableColumnFilter: true,
      filterFn: (row, columnId, filterStatuses) => {
        if (filterStatuses.length === 0) return true;
        const status = row.getValue(columnId);
        return filterStatuses.includes(status?.id);
      },
    },
    {
      accessorKey: "escaneado",
      meta: { className: "centro" },
      header: "SURTIDO",
      cell: (info) => (
        <span>{`${info.getValue() || 0} / ${info.row.original.cantidad}`}</span>
      ),
    },
    {
      accessorKey: "estado",
      meta: { className: "centro" },
      header: "ESTADO",
      cell: (info) => (
        <span className={`estado-badge ${claveEstado(info.getValue() || "incompleto")}`}>
          {etiquetaEstado(info.getValue(), "Incompleto")}
        </span>
      ),
    },
    {
      accessorKey: "acciones",
      meta: { className: "acciones" },
      header: "",
      enableSorting: false,
      cell: (info) => {
        const detalle = info.row.original;
        const puedeSurtir =
          detalle.estado !== "completado" && estadoVenta !== "Devolucion";

        return (
          <ContentAccionesTabla
            funcionSurtir={puedeSurtir ? () => surtir(detalle) : null}
          />
        );
      },
    },
  ];

  const table = useReactTable({
    data: filas,
    columns,
    state: {
      columnFilters,
      globalFilter: buscador,
    },
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    columnResizeMode: "onChange",
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  if (rawData == null) return null;

  return (
    <Container>
      <div className="tabla-scroll">
        <table className="responsive-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={header.column.columnDef.meta?.className}
                  >
                    <div className="header-content">
                      <span>{header.column.columnDef.header}</span>
                      {header.column.getCanSort() && (
                        <span onClick={header.column.getToggleSortingHandler()}>
                          <span className="flechas">
                            <FaCaretUp
                              className={
                                header.column.getIsSorted() === "asc"
                                  ? "active"
                                  : ""
                              }
                              style={{ cursor: "pointer" }}
                            />
                            <FaCaretDown
                              className={
                                header.column.getIsSorted() === "desc"
                                  ? "active"
                                  : ""
                              }
                              style={{ cursor: "pointer" }}
                            />
                          </span>
                        </span>
                      )}
                    </div>
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`resizer ${
                        header.column.getIsResizing() ? "isResizing" : ""
                      }`}
                    />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((item) => (
              <tr key={item.id}>
                {item.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={cell.column.columnDef.meta?.className}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Paginacion table={table} />
    </Container>
  );
}

const Container = styled.div`
  ${tablaBase}
  --tabla-min: 640px;
`;
