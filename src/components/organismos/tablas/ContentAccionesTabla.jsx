import styled from "styled-components";
import { AccionTabla } from "../../../index";
import { v } from "../../../styles/variables";
import { MdDelete } from "react-icons/md";
import { FaEye, FaTruckFast } from "react-icons/fa6";

export function ContentAccionesTabla({
  funcionEditar,
  funcionEliminar,
  funcionSurtir,
  funcionVer,
}) {
  return (
    <Container>
      {funcionEditar && (
        <AccionTabla
          funcion={funcionEditar}
          fontSize="18px"
          color="#7d7d7d"
          icono={<v.iconeditarTabla />}
        />
      )}
      {funcionEliminar && (
        <AccionTabla
          funcion={funcionEliminar}
          fontSize="20px"
          color="#f76e8e"
          icono={<MdDelete />}
        />
      )}
      {funcionSurtir && (
        <AccionTabla
          funcion={funcionSurtir}
          fontSize="20px"
          color={v.verde}
          icono={<FaTruckFast />}
        />
      )}
      {funcionVer && (
        <AccionTabla
          funcion={funcionVer}
          fontSize="20px"
          color={v.colorPrincipal}
          icono={<FaEye />}
        />
      )}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  @media (max-width: 48em) {
    justify-content: end;
  }
`;
