import styled from "styled-components";
import { tarjeta } from "../../../styles/tarjeta";
import { EncabezadoTarjeta } from "./EncabezadoTarjeta";

/**
 * Summary card: a list of "name - amount" rows (one per brand on the
 * dashboard) or any custom content passed as children.
 */
export function CardSmall({
  funcion,
  titulo,
  subtitulo,
  icono,
  data = [],
  loading = false,
  emptyMessage = "No hay datos disponibles",
  children,
  headerButton,
}) {
  return (
    <Container onClick={funcion}>
      <EncabezadoTarjeta icono={icono} titulo={titulo} subtitulo={subtitulo}>
        {headerButton && <div className="header-button">{headerButton}</div>}
      </EncabezadoTarjeta>
      <div className="tarjeta-cuerpo">
        {children ? (
          children
        ) : loading ? (
          <div className="loading">
            <p>Cargando...</p>
          </div>
        ) : data.length > 0 ? (
          <ul className="lista">
            {data.map((item, index) => (
              <li key={index}>
                <span className="principal">{item.nombre}</span>
                <span className="valor">{item.cantidad}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>{emptyMessage}</p>
          </div>
        )}
      </div>
    </Container>
  );
}

const Container = styled.div`
  ${tarjeta}
  .lista li {
    padding: 5px 0;
    border-bottom: 0;
  }
`;
