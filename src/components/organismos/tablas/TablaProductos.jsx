import styled from "styled-components";
import { tablaBase } from "../../../styles/tablaBase";
import {
  ContentAccionesTabla,
  useProductosStore,
  Paginacion,
  useUsuariosStore,
} from "../../../index";
import Swal from "sweetalert2";

import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";

export function TablaProductos({
  data: rawData,
  SetopenRegistro,
  setdataSelect,
  setAccion,
}) {
  // Hooks must run on every render, so we normalize instead of returning early.
  const data = useMemo(() => rawData ?? [], [rawData]);

  const [, setData] = useState(data);
  const { eliminarProducto } = useProductosStore();
  const { dataUsuarios } = useUsuariosStore();

  const navigate = useNavigate();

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
        await eliminarProducto({ id: p.id });
      }
    });
  }

  function editar(data) {
    SetopenRegistro(true);
    setdataSelect(data);
    setAccion("Editar");
  }


  const handleVerCajas = (producto) => {
    navigate(`/almacen/${producto.id}/cajas`);
  };


  const columns = [
    {
      accessorKey: "codigo",
      meta: { className: "secundario" },
      header: "Código",
      cell: (info) => <span>{info.getValue()}</span>,
    },
    {
      accessorKey: "nombre",
      header: "NOMBRE",
      cell: (info) => <span>{info.getValue()}</span>,
    },
    {
      accessorKey: "marcas.nombre",
      header: "MARCA",
      cell: (info) => <span>{info.getValue() || "-"}</span>,
    },
    {
      accessorKey: "total",
      meta: { className: "centro" },
      header: "TOTAL",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "tarimas",
      meta: { className: "centro" },
      header: "TARIMAS",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "cantidad_rack",
      meta: { className: "centro" },
      header: "EN RACK",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "cantidad_suelto",
      meta: { className: "centro" },
      header: "SUELTO",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "cantidad_piso",
      meta: { className: "centro" },
      header: "PISO",
      cell: (info) => <span>{info.getValue() || 0}</span>,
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
          funcionVer={() => handleVerCajas(info.row.original)}
        />
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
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
  --tabla-min: 860px;
`;
