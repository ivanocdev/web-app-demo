import styled from "styled-components";
import { FaHourglassHalf } from "react-icons/fa6";
import { tarjeta } from "../../../styles/tarjeta";
import { EncabezadoTarjeta } from "./EncabezadoTarjeta";

// Red: 3 days or less, amber: up to 6, green: further away.
const urgencia = (dias) => (dias <= 3 ? "rojo" : dias <= 6 ? "ambar" : "verde");

export function CardCaducar({
  titulo = "Próximos a caducar",
  data = [],
  loading = false,
  emptyMessage = "No hay productos por caducar",
  headerButton,
}) {
  return (
    <Container>
      <EncabezadoTarjeta icono={FaHourglassHalf} titulo={titulo}>
        {headerButton && <div className="header-button">{headerButton}</div>}
      </EncabezadoTarjeta>
      <div className="tarjeta-cuerpo">
        {loading ? (
          <div className="loading">
            <p>Cargando...</p>
          </div>
        ) : data.length > 0 ? (
          <ul className="lista">
            {data.map((item, index) => (
              <li key={index}>
                <div>
                  <div className="principal">{item.producto}</div>
                  <div className="secundario">{item.marca}</div>
                </div>
                <span className={`badge ${urgencia(item.dias)}`}>
                  {item.dias} {item.dias === 1 ? "día" : "días"}
                </span>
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
`;
