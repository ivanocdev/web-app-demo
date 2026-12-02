import styled from "styled-components";
import {
  Btnsave,
  Buscador,
  useRacksStore,
  TablaRacks,
  RegistrarRacks,
  useUsuariosStore,
} from "../../index";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import { pageLayout } from "../../styles/pageLayout";
import { FaBoxesStacked, FaPlus } from "react-icons/fa6";

import { useState, useEffect } from "react";

export function RacksTemplate() {
  const [openRegistro, SetopenRegistro] = useState(false);
  const { dataRacks, mostrarRacks, buscarProductos, setBuscador } =
    useRacksStore();
  const [accion, setAccion] = useState("");
  const [dataSelect, setdataSelect] = useState([]);

  const { dataUsuarios } = useUsuariosStore();
  const esEncargado = dataUsuarios?.id_rol === 3;

  function nuevoRegistro() {
    SetopenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect({});
  }

  const handleBuscar = async (valor) => {
    setBuscador(valor);

    if (valor.trim() === "") {
      await mostrarRacks();
    } else {
      await buscarProductos({ buscador: valor });
    }
  };

  useEffect(() => {
    mostrarRacks();
  }, [mostrarRacks]);

  return (
    <Container>
      {openRegistro && (
        <RegistrarRacks
          onClose={() => SetopenRegistro(!openRegistro)}
          dataSelect={dataSelect}
          accion={accion}
        />
      )}

      <EncabezadoPagina icono={FaBoxesStacked} titulo="Racks" />

      <section className="main">
        <section className="header">
          <div className="toolbar-busqueda">
            <Buscador setBuscador={handleBuscar} />
          </div>

          {!esEncargado && (
            <div className="toolbar-acciones">
              <Btnsave
                funcion={nuevoRegistro}
                type="button"
                titulo="Nuevo rack"
                icono={<FaPlus />}
              />
            </div>
          )}
        </section>
        <TablaRacks
          data={dataRacks}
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
