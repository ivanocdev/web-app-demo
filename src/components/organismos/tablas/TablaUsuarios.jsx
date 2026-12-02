import styled from "styled-components";
import { tablaBase } from "../../../styles/tablaBase";
import { claveEstado, etiquetaEstado, formatearFecha } from "../../../utils/formato";
import {
  useUsuariosStore,
  Paginacion,
  ContentAccionesTabla,
} from "../../../index";

import {
  useState,
  useMemo,
  useCallback,
} from "react";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
import Swal from "sweetalert2";

export function TablaUsuarios({
  SetopenRegistro,
  setdataSelect,
  setAccion,
  buscador = "",
}) {
  const { dataTodosUsuarios, eliminarUsuario } = useUsuariosStore();
  const [columnFilters, setColumnFilters] = useState([]);

  const editar = useCallback(
    (data) => {
      SetopenRegistro(true);
      setdataSelect(data);
      setAccion("Editar");
    },
    [SetopenRegistro, setdataSelect, setAccion]
  );

  const eliminar = useCallback(
    (usuario) => {
      Swal.fire({
        title: "¿Estás seguro(a)?",
        text: "Una vez eliminado, ¡no podrá recuperar este usuario!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#D92D20",
        cancelButtonColor: "#667085",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            await eliminarUsuario({ id: usuario.id });
            Swal.fire({
              icon: "success",
              title: "¡Eliminado!",
              text: "El usuario ha sido eliminado correctamente.",
              timer: 2000,
              showConfirmButton: false,
            });
          } catch {
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Hubo un problema al eliminar el usuario.",
            });
          }
        }
      });
    },
    [eliminarUsuario]
  );

  const columns = useMemo(
    () => [
      {
        accessorKey: "nombres",
        header: "NOMBRE",
        cell: (info) => <span>{info.getValue()}</span>,
      },
      {
        accessorKey: "telefono",
        header: "TELÉFONO",
        cell: (info) => <span>{info.getValue() || "-"}</span>,
      },
      {
        accessorKey: "correo",
        header: "CORREO",
        cell: (info) => <span>{info.getValue() || "-"}</span>,
      },
      {
        accessorKey: "roles.nombre",
        header: "ROL",
        cell: (info) => <span>{info.getValue() || "-"}</span>,
      },
      {
        accessorKey: "estado",
        meta: { className: "centro" },
        header: "ESTADO",
        cell: (info) => (
          <span className={`estado ${claveEstado(info.getValue() || "activo")}`}>
            {etiquetaEstado(info.getValue(), "Activo")}
          </span>
        ),
      },
      {
        accessorKey: "fecharegistro",
        header: "REGISTRO",
        cell: (info) => (
          <span>{formatearFecha(info.getValue())}</span>
        ),
      },
      {
        accessorKey: "acciones",
        meta: { className: "acciones" },
        header: "",
        enableSorting: false,
        cell: (info) => (
          <ContentAccionesTabla
            funcionEditar={() => editar(info.row.original)}
            funcionEliminar={() => eliminar(info.row.original)}
          />
        ),
      },
    ],
    [editar, eliminar]
  );

  const tableData = useMemo(() => dataTodosUsuarios || [], [dataTodosUsuarios]);

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    columnResizeMode: "onChange",
    state: {
      columnFilters,
      globalFilter: buscador,
    },
    globalFilterFn: "includesString",
    onColumnFiltersChange: setColumnFilters,
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  if (!tableData.length) {
    return (
      <Container>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
          }}
        >
          <span>No hay usuarios registrados</span>
        </div>
      </Container>
    );
  }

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
  --tabla-min: 900px;
`;
