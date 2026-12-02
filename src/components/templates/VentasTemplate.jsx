import styled from "styled-components";
import {
  useVentasStore,
  TablaVentas,
  Btnsave,
  Buscador,
  RegistrarVenta,
  useUsuariosStore,
} from "../../index";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import { pageLayout } from "../../styles/pageLayout";
import { FaFileInvoiceDollar, FaPlus, FaRotateLeft } from "react-icons/fa6";
import { useState } from "react";
import { RegistrarDevolucion } from "../organismos/formularios/RegistrarDevolucion";

export function VentasTemplate() {
  const [, setModalOpen] = useState(false);
  const [openRegistro, SetopenRegistro] = useState(false);
  const [accion, setAccion] = useState("");
  const [dataSelect, setdataSelect] = useState([]);
  const { dataVentas } = useVentasStore();
  const [openDevolucion, setOpenDevolucion] = useState(false);
  const [buscador, setBuscador] = useState("");

  const { dataUsuarios } = useUsuariosStore();
  const esEncargado = dataUsuarios?.id_rol === 3;

  function nuevoRegistro() {
    SetopenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect([]);
  }

  function nuevaDevolucion() {
    setOpenDevolucion(!openDevolucion);
  }

  return (
    <Container>
      {openRegistro && (
        <RegistrarVenta
          onClose={() => SetopenRegistro(!openRegistro)}
          dataSelect={dataSelect}
          accion={accion}
        />
      )}

      {openDevolucion && (
        <RegistrarDevolucion
          onClose={() => setOpenDevolucion(!openDevolucion)}
        />
      )}

      <EncabezadoPagina icono={FaFileInvoiceDollar} titulo="Ventas" />

      <section className="main">
        <section className="header">
          <div className="toolbar-busqueda">
            <Buscador setBuscador={setBuscador} />
          </div>

          <div className="toolbar-acciones">
            {!esEncargado && (
              <Btnsave
                funcion={nuevaDevolucion}
                variant="secondary"
                type="button"
                titulo="Registrar devolución"
                icono={<FaRotateLeft />}
              />
            )}

            <Btnsave
              funcion={nuevoRegistro}
              type="button"
              titulo="Nueva venta"
              icono={<FaPlus />}
            />
          </div>
        </section>

        <TablaVentas
          data={dataVentas}
          buscador={buscador}
          onVerDetalle={() => setModalOpen(true)}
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
