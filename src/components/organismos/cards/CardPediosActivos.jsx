import styled from "styled-components";
import { FaClipboardList } from "react-icons/fa6";
import { tarjeta } from "../../../styles/tarjeta";
import { claveEstado, etiquetaEstado } from "../../../utils/formato";
import { EncabezadoTarjeta } from "./EncabezadoTarjeta";

export function CardPedidosActivos({
  titulo = "Pedidos activos",
  data = [],
  loading = false,
  emptyMessage = "No hay pedidos activos",
  headerButton,
}) {
  return (
    <Container>
      <EncabezadoTarjeta icono={FaClipboardList} titulo={titulo}>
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
                  <div className="principal">{item.codigo}</div>
                  <div className="secundario">{item.marca}</div>
                </div>
                <span className={`badge ${claveEstado(item.estado)}`}>
                  {item.estado === "recibido" && item.fecha
                    ? `Recibido ${item.fecha}`
                    : etiquetaEstado(item.estado)}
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
