import styled from "styled-components";
import {
  TablaCajas,
  Buscador,
  Btnsave,
  useUsuariosStore,
} from "../../index";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import { pageLayout } from "../../styles/pageLayout";
import { FaBoxOpen, FaPlus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { RegistrarCajas } from "../organismos/formularios/RegistrarCajas";

export function CajasProductoTemplate({
  cajas,
  showBackButton,
  backRoute,
  refreshCajas,
}) {
  const [openRegistro, SetopenRegistro] = useState(false);
  const [accion, setAccion] = useState("");
  const [dataSelect, setdataSelect] = useState([]);
  const [buscador, setBuscador] = useState("");
  const [, setIsExploding] = useState(false);

  const { dataUsuarios } = useUsuariosStore();

  const esEncargado = dataUsuarios?.id_rol === 3;

  const navigate = useNavigate();

  function nuevoRegistro() {
    SetopenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect([]);
  }

  return (
    <Container>
      {openRegistro && (
        <RegistrarCajas
          onClose={() => SetopenRegistro(!openRegistro)}
          dataSelect={dataSelect}
          accion={accion}
          setIsExploding={setIsExploding}
          refreshCajas={refreshCajas}
          setAccion={setAccion}
          setdataSelect={setdataSelect}
        />
      )}

      <EncabezadoPagina
        icono={FaBoxOpen}
        titulo="Inventario del producto"
        subtitulo="Cajas, producto suelto y en piso, con su caducidad y ubicación"
        onVolver={showBackButton ? () => navigate(backRoute) : undefined}
      />
      <section className="main">
        <section className="header">
          <div className="toolbar-busqueda">
            <Buscador setBuscador={setBuscador} />
          </div>
          {!esEncargado && (
            <div className="toolbar-acciones">
              <Btnsave
                funcion={nuevoRegistro}
                type="button"
                titulo="Nuevo Registro"
                icono={<FaPlus />}
              />
            </div>
          )}
        </section>
        <TablaCajas
          buscador={buscador}
          data={cajas}
          refreshCajas={refreshCajas}
          setAccion={setAccion}
          setdataSelect={setdataSelect}
          SetopenRegistro={SetopenRegistro}
        />
      </section>
    </Container>
  );
}

const Container = styled.div`
  ${pageLayout}
`;
