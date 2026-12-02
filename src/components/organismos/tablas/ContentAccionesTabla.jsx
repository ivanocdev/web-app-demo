import styled, { useTheme } from "styled-components";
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
  const theme = useTheme();
  return (
    <Container>
      {/* Optional action first: with right alignment, edit/delete/view
          keep the same position on every row. */}
      {funcionSurtir && (
        <AccionTabla
          funcion={funcionSurtir}
          titulo="Surtir"
          fontSize="20px"
          color={v.verde}
          icono={<FaTruckFast />}
        />
      )}
      {funcionEditar && (
        <AccionTabla
          funcion={funcionEditar}
          titulo="Editar"
          fontSize="18px"
          color="#7d7d7d"
          icono={<v.iconeditarTabla />}
        />
      )}
      {funcionEliminar && (
        <AccionTabla
          funcion={funcionEliminar}
          titulo="Eliminar"
          fontSize="20px"
          color="#f76e8e"
          icono={<MdDelete />}
        />
      )}
      {funcionVer && (
        <AccionTabla
          funcion={funcionVer}
          titulo="Ver detalle"
          fontSize="20px"
          color={theme.color1}
          icono={<FaEye />}
        />
      )}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 2px;
`;
