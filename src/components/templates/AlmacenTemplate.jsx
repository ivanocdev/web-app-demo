import styled from "styled-components";
import {
  Btnsave,
  Buscador,
  useProductosStore,
  TablaProductos,
  RegistrarProductos,
  useUsuariosStore,
} from "../../index";
import { v } from "../../styles/variables";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import { pageLayout } from "../../styles/pageLayout";
import { FaWarehouse, FaPlus } from "react-icons/fa6";
import { FiDownload, FiUpload } from "react-icons/fi";
import { useState } from "react";
import { ModalFiltros } from "../moleculas/ModalFiltros";
import { CargarProductosExcel } from "../moleculas/CargarProductosExcel";
import { ExportarProductosExcel } from "../moleculas/ExportarProductosExcel";

export function AlmacenTemplate() {
  const [openRegistro, SetopenRegistro] = useState(false);
  const [openFiltros, setOpenFiltros] = useState(false);
  const [openCargarExcel, setOpenCargarExcel] = useState(false); 
  const [openExportarExcel, setOpenExportarExcel] = useState(false);

  const { dataUsuarios } = useUsuariosStore();
  const esEncargado = dataUsuarios?.id_rol === 3;

  const {
    dataProductos,
    buscarProductosConFiltros,
    mostrarProductosConFiltros,
    setBuscador,
    filtros,
    setFiltros,
  } = useProductosStore();
  const [accion, setAccion] = useState("");
  const [dataSelect, setdataSelect] = useState([]);

  function nuevoRegistro() {
    SetopenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect([]);
  }

  const handleBuscar = async (valor) => {
    setBuscador(valor);
    if (valor.trim() === "") {
      await mostrarProductosConFiltros();
    } else {
      await buscarProductosConFiltros({ buscador: valor });
    }
  };

  const handleApplyFilters = async (nuevosFiltros) => {
    setFiltros(nuevosFiltros);
    
    const buscadorActual = useProductosStore.getState().buscador;
    if (buscadorActual && buscadorActual.trim() !== "") {
      await buscarProductosConFiltros({ buscador: buscadorActual });
    } else {
      await mostrarProductosConFiltros();
    }
  };

  return (
    <Container>
      {openRegistro && (
        <RegistrarProductos
          onClose={() => SetopenRegistro(!openRegistro)}
          dataSelect={dataSelect}
          accion={accion}
        />
      )}

      {openCargarExcel && (
        <CargarProductosExcel onClose={() => setOpenCargarExcel(false)} />
      )}

      {openExportarExcel && (
        <ExportarProductosExcel onClose={() => setOpenExportarExcel(false)} />
      )}

      <ModalFiltros
        isOpen={openFiltros}
        onClose={() => setOpenFiltros(false)}
        onApplyFilters={handleApplyFilters}
        filtrosActivos={filtros}
      />

      <EncabezadoPagina icono={FaWarehouse} titulo="Almacén" />

      <section className="main">
        <section className="header">
          <div className="toolbar-busqueda">
            <FilterButton
              onClick={() => setOpenFiltros(true)}
              $hasFilters={filtros.marca !== ""}
            >
              <v.iconoFiltro />
              {filtros.marca !== "" && <FilterDot />}
            </FilterButton>
            <Buscador setBuscador={handleBuscar} />
          </div>

          {!esEncargado && (
            <div className="toolbar-acciones">
              <Btnsave
                funcion={() => setOpenExportarExcel(true)}
                variant="secondary"
                type="button"
                titulo="Exportar Excel"
                icono={<FiDownload />}
              />

              <Btnsave
                funcion={() => setOpenCargarExcel(true)}
                variant="secondary"
                type="button"
                titulo="Cargar Excel"
                icono={<FiUpload />}
              />

              <Btnsave
                funcion={nuevoRegistro}
                type="button"
                titulo="Nuevo producto"
                icono={<FaPlus />}
              />
            </div>
          )}
        </section>
        <TablaProductos
          data={dataProductos}
          SetopenRegistro={SetopenRegistro}
          setdataSelect={setdataSelect}
          setAccion={setAccion}
        />
      </section>
    </Container>
  );
}

const Container = styled.div`
  ${pageLayout}
`;

const FilterButton = styled.button`
  background: ${(props) =>
    props.$hasFilters ? v.colorBotones : props.theme.bgtotal};
  color: ${(props) => (props.$hasFilters ? "white" : "#6b7280")};
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.2s;
  flex: none;
  height: 42px;
  width: 42px;

  &:hover {
    background: ${(props) =>
      props.$hasFilters
        ? v.colorBotones
          ? `${v.colorBotones}dd`
          : "#2563eb"
        : "#f3f4f6"};
    border-color: ${(props) =>
      props.$hasFilters ? v.colorBotones || "#3b82f6" : "#9ca3af"};
  }
`;

const FilterDot = styled.div`
  position: absolute;
  top: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid #e5e5e5;
`;
