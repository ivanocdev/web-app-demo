import styled from "styled-components";
import { tablaBase } from "../../../styles/tablaBase";
import {
  ContentAccionesTabla,
  useRacksStore,
  Paginacion,
  useUsuariosStore,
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

export function TablaRacks({
  data: rawData,
  SetopenRegistro,
  setdataSelect,
  setAccion,
}) {
  // Hooks must run on every render, so we normalize instead of returning early.
  const data = useMemo(() => rawData ?? [], [rawData]);

  const [, setData] = useState(data);
  const [columnFilters] = useState([]);
  const { eliminarRack } = useRacksStore();

  const { dataUsuarios } = useUsuariosStore();

  const esEncargado = dataUsuarios?.id_rol === 3;

  function eliminar(p) {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#D92D20",
      cancelButtonColor: "#667085",
      confirmButtonText: "Sí, eliminarlo",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await eliminarRack({ id: p.id });
      }
    });
  }

  function editar(data) {
    SetopenRegistro(true);
    setdataSelect(data);
    setAccion("Editar");
  }

  const columns = [
    {
      accessorKey: "codigo_rack",
      header: "# RACK",
      cell: (info) => <span>{info.getValue()}</span>,
    },

    {
      accessorKey: "nivel",
      meta: { className: "centro" },
      header: "NIVEL",
      cell: (info) => <span>{info.getValue() || "-"}</span>,
    },
    {
      accessorKey: "lado",
      meta: { className: "centro" },
      header: "LADO",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "posicion",
      meta: { className: "centro" },
      header: "Posición",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },

    {
      accessorKey: "ocupado",
      meta: { className: "centro" },
      header: "OCUPADO",
      cell: (info) => {
        const value = info.getValue();
        return (
          <span>{value === true ? "Sí" : value === false ? "No" : "-"}</span>
        );
      },
    },
    {
      accessorKey: "productos_info",
      header: "PRODUCTO(S)",
      cell: (info) => {
        const productos = info.getValue();
        if (!productos || productos.length === 0) {
          return <span style={{ color: "#6c757d" }}>Sin producto</span>;
        }

        return (
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {productos.map((producto) => (
              <span key={producto.id}>{producto.nombre}</span>
            ))}
          </div>
        );
      },
    },
    {
      accessorKey: "acciones",
      meta: { className: "acciones" },
      header: "",
      enableSorting: false,
      cell: (info) => (
        <ContentAccionesTabla
          funcionEditar={!esEncargado ? () => editar(info.row.original) : null}
          funcionEliminar={
            !esEncargado ? () => eliminar(info.row.original) : null
          }
        />
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters,
    },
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
    meta: {
      updateData: (rowIndex, columnId, value) =>
        setData((prev) =>
          prev.map((row, index) =>
            index === rowIndex
              ? {
                  ...prev[rowIndex],
                  [columnId]: value,
                }
              : row
          )
        ),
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
  --tabla-min: 760px;
`;
