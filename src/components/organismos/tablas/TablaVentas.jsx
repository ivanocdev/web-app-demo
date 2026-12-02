import styled from "styled-components";
import { tablaBase } from "../../../styles/tablaBase";
import {
  useVentasStore,
  Paginacion,
  ContentAccionesTabla,
  useUsuariosStore,
  descargarOrdenSurtido,
} from "../../../index";

import { useState, useEffect } from "react";

import { HiOutlineDocumentText } from "react-icons/hi";

import { FaCaretDown, FaCaretUp } from "react-icons/fa6";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export function TablaVentas({
  data,
  SetopenRegistro,
  setdataSelect,
  setAccion,
  buscador,
}) {
  const { dataVentas } = useVentasStore();
  const [, setData] = useState(data);

  const { dataUsuarios } = useUsuariosStore();
  const esEncargado = dataUsuarios?.id_rol === 3;

  const navigate = useNavigate();

  const handleVerDetalle = (venta) => {
    navigate(`/ventas/${venta.id}/productos`);
  };

  function editar(data) {
    SetopenRegistro(true);
    setdataSelect(data);
    setAccion("Editar");
  }

  function surtir(venta) {
    Swal.fire({
      title: "¿Surtir este pedido?",
      text: "Esta acción descontará el inventario necesario para cubrir el pedido.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, surtir",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (!result.isConfirmed) return;

      const { surtirVenta } = useVentasStore.getState();
      const resumen = await surtirVenta(venta.id);
      if (!resumen) return;

      await descargarOrdenSurtido({
        codigoPedido: venta.codigo,
        fecha: venta.fecha,
        productos: resumen.detalle,
      });

      if (resumen.incompletos === 0) {
        Swal.fire({
          icon: "success",
          title: "¡Pedido surtido!",
          text: `Se completaron los ${resumen.completados} productos del pedido.`,
          timer: 2500,
          showConfirmButton: false,
        });
      } else {
        const listaFaltantes = resumen.faltantes
          .map(
            (f) => `<li>${f.codigo} - ${f.nombre}: faltan ${f.cantidad_faltante}</li>`
          )
          .join("");
        Swal.fire({
          icon: "warning",
          title: "Surtido incompleto",
          html: `Se completaron ${resumen.completados} de ${resumen.total_detalles_procesados} productos.<br/><br/><ul style="text-align:left">${listaFaltantes}</ul>`,
        });
      }
    });
  }

  function eliminar(venta) {
    Swal.fire({
      title: "¿Estás seguro(a)?",
      text: "Una vez eliminada, ¡no podrá recuperar esta venta y todos sus productos asociados!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const { eliminarVenta } = useVentasStore.getState();
          await eliminarVenta({ id: venta.id });

          Swal.fire({
            icon: "success",
            title: "¡Eliminada!",
            text: "La venta ha sido eliminada correctamente.",
            timer: 2000,
            showConfirmButton: false,
          });
        } catch {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Hubo un problema al eliminar la venta.",
          });
        }
      }
    });
  }

  const columns = [
    {
      accessorKey: "codigo",
      header: "# CODIGO",
      cell: (info) => <span>{info.getValue()}</span>,
    },
    {
      accessorKey: "marcas.nombre",
      header: "MARCA",
      cell: (info) => <span>{info.getValue() || "-"}</span>,
    },
    {
      accessorKey: "cantidad_productos",
      meta: { className: "centro" },
      header: "CANTIDAD",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "cantidad_total",
      meta: { className: "centro" },
      header: "TOTAL",
      cell: (info) => <span>{info.getValue() || 0}</span>,
    },
    {
      accessorKey: "fecha",
      header: "FECHA",
      cell: (info) => (
        <span>{new Date(info.getValue()).toLocaleDateString()}</span>
      ),
    },
    {
      accessorKey: "usuarios.nombres",
      header: "RESPONSABLE",
      cell: (info) => {
        const esDevolucion = info.row.original.estado === "Devolucion";
        return (
          <span>{esDevolucion ? "" : info.getValue() || "No asignado"}</span>
        );
      },
    },
    {
      accessorKey: "factura_url",
      meta: { className: "centro" },
      header: "FACTURA",
      enableSorting: false,
      cell: (info) =>
        info.getValue() ? (
          <a
            href={info.getValue()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ver-factura"
          >
            <HiOutlineDocumentText />
          </a>
        ) : (
          <span>-</span>
        ),
    },
    {
      accessorKey: "estado",
      meta: { className: "centro" },
      header: "ESTADO",
      cell: (info) => {
        const estado = info.getValue();
        return (
          <span
            className={`estado-badge ${
              estado === "Devolucion" ? "devolucion" : "normal"
            }`}
          >
            {estado || "Normal"}
          </span>
        );
      },
    },
    {
      accessorKey: "acciones",
      meta: { className: "acciones" },
      header: "",
      enableSorting: false,
      cell: (info) => {
        const estado = info.row.original.estado;
        const esDevolucion = estado === "Devolucion";
        const mostrarAcciones = !esEncargado && !esDevolucion;
        const puedeSurtir = estado !== "completado" && !esDevolucion;

        return (
          <ContentAccionesTabla
            funcionEditar={
              mostrarAcciones ? () => editar(info.row.original) : null
            }
            funcionEliminar={
              mostrarAcciones ? () => eliminar(info.row.original) : null
            }
            funcionSurtir={
              puedeSurtir ? () => surtir(info.row.original) : null
            }
            funcionVer={() => handleVerDetalle(info.row.original)}
          />
        );
      },
    },
  ];

  const table = useReactTable({
    data: dataVentas || [],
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

  useEffect(() => {
    if (buscador) {
      table.setGlobalFilter(buscador);
    } else {
      table.setGlobalFilter(undefined);
    }
  }, [buscador, table]);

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
  --tabla-min: 980px;

  .btn-ver-factura {
    display: inline-grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    font-size: 18px;
    color: ${({ theme }) => theme.color1};
    &:hover {
      background-color: ${({ theme }) => theme.color2};
    }
  }
`;
