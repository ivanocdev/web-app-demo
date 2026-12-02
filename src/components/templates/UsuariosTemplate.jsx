import styled from "styled-components";
import {
  useUsuariosStore,
  TablaUsuarios,
  Btnsave,
  Buscador,
  RegistrarUsuario,
} from "../../index";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import { pageLayout } from "../../styles/pageLayout";
import { FaPlus, FaUsers } from "react-icons/fa6";
import { useState } from "react";

export function UsuariosTemplate() {
  const [openRegistro, SetopenRegistro] = useState(false);
  const [accion, setAccion] = useState("");
  const [dataSelect, setdataSelect] = useState([]);
  const [buscador, setBuscador] = useState("");
  const [, setIsExploding] = useState(false);
  const { dataTodosUsuarios } = useUsuariosStore();

  function nuevoRegistro() {
    SetopenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect([]);
  }

  return (
    <Container>
      {openRegistro && (
        <RegistrarUsuario
          onClose={() => SetopenRegistro(!openRegistro)}
          dataSelect={dataSelect}
          accion={accion}
          setIsExploding={setIsExploding}
        />
      )}

      <EncabezadoPagina icono={FaUsers} titulo="Personal" />

      <section className="main">
        <section className="header">
          <div className="toolbar-busqueda">
            <Buscador setBuscador={setBuscador} />
          </div>

          <div className="toolbar-acciones">
            <Btnsave
              funcion={nuevoRegistro}
              type="button"
              titulo="Nuevo usuario"
              icono={<FaPlus />}
            />
          </div>
        </section>

        <TablaUsuarios
          buscador={buscador}
          data={dataTodosUsuarios}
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
