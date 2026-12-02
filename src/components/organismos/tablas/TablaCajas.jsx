import styled from "styled-components";
import { tablaBase } from "../../../styles/tablaBase";
import { formatearFecha } from "../../../utils/formato";
import {
  ContentAccionesTabla,
  Paginacion,
} from "../../../index";

import { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";
import Swal from "sweetalert2";
import { supabase, useUsuariosStore } from "../../../index";

export function TablaCajas({
  data,
  refreshCajas,
  setAccion,
  setdataSelect,
  SetopenRegistro,
  buscador = "",
}) {
  const [columnFilters] = useState([]);
  const { dataUsuarios } = useUsuariosStore();

  const esEncargado = dataUsuarios?.id_rol === 3;

  const columns = [
    {
      accessorKey: "codigo_barras",
      header: "CÓDIGO BARRAS",
      cell: (info) => <span>{info.getValue() || "-"}</span>,
    },
    {
      accessorKey: "cantidad",
      meta: { className: "centro" },
      header: "CANTIDAD",
      cell: (info) => <span>{info.getValue()}</span>,
    },
    {
      accessorKey: "fecha_caducidad",
      header: "CADUCIDAD",
      cell: (info) => <span>{formatearFecha(info.getValue())}</span>,
    },
    {
      accessorKey: "ubicacion",
      header: "UBICACIÓN",
      cell: (info) => (
        <span
          style={{
            fontWeight: info.row.original.tipo !== "caja" ? "bold" : "normal",
            color:
              info.row.original.tipo === "suelto"
                ? "#e67e22"
                : info.row.original.tipo === "piso"
                ? "#e74c3c"
                : "inherit",
          }}
        >
          {info.getValue() || "-"}
        </span>
      ),
    },
    {
      accessorKey: "fecha_entrada",
      header: "ENTRADA",
      cell: (info) => <span>{formatearFecha(info.getValue())}</span>,
    },

    {
      accessorKey: "acciones",
      meta: { className: "acciones" },
      header: "",
      enableSorting: false,
      cell: (info) => (
        <ContentAccionesTabla
          funcionEditar={
            !esEncargado ? () => editarRegistro(info.row.original) : null
          }
          funcionEliminar={
            !esEncargado ? () => eliminarRegistro(info.row.original) : null
          }
        />
      ),
    },
  ];

  function editarRegistro(registro) {
    setAccion("Editar");
    setdataSelect(registro);
    SetopenRegistro((prev) => {
      if (!prev) return true;
      return prev;
    });
  }

  async function eliminarRegistro(registro) {
    const tipoTexto =
      registro.tipo === "caja"
        ? "caja"
        : registro.tipo === "suelto"
        ? "registro suelto"
        : "registro de piso";

    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: `¡No podrás revertir la eliminación de este ${tipoTexto}!`,
      icon: "warning",
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#D92D20",
      cancelButtonColor: "#667085",
      confirmButtonText: "Sí, eliminarlo",
    });

    if (result.isConfirmed) {
      try {
        if (registro.tipo === "caja" && registro.rack_id) {
          await supabase
            .from("racks")
            .update({ ocupado: false })
            .eq("id", registro.rack_id);
        }

        let tabla;
        switch (registro.tipo) {
          case "caja":
            tabla = "cajas";
            break;
          case "suelto":
            tabla = "suelto";
            break;
          case "piso":
            tabla = "piso";
            break;
          default:
            throw new Error("Tipo de registro no válido");
        }

        await supabase.from(tabla).delete().eq("id", registro.id);

        if (typeof refreshCajas === "function") {
          refreshCajas();
        }

        Swal.fire({
          icon: "success",
          title: "¡Eliminado!",
          text: `El ${tipoTexto} ha sido eliminado correctamente.`,
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        Swal.fire("Error", error.message, "error");
      }
    }
  }

  const table = useReactTable({
    data: data || [],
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
  --tabla-min: 720px;
`;
