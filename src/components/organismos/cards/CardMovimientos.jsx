import styled from "styled-components";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { tarjeta } from "../../../styles/tarjeta";
import { EncabezadoTarjeta } from "./EncabezadoTarjeta";

export function CardMovimientos({ data = [], loading }) {
  return (
    <Container>
      <EncabezadoTarjeta icono={FaArrowRightArrowLeft} titulo="Movimientos recientes" />
      <div className="tarjeta-cuerpo">
        {loading ? (
          <div className="loading">
            <p>Cargando...</p>
          </div>
        ) : data.length > 0 ? (
          <table className="movimientos">
            <thead>
              <tr>
                <th>Código</th>
                <th className="num">Cantidad</th>
                <th>Almacén</th>
                <th>Día</th>
                <th className="fin">Tipo</th>
              </tr>
            </thead>
            <tbody>
              {data.map((mov, index) => (
                <tr key={index}>
                  <td className="fuerte">{mov.pedido}</td>
                  <td className="num">{mov.cantidad}</td>
                  <td>{mov.marca}</td>
                  <td className="tenue">{mov.dia}</td>
                  <td className="fin">
                    <span className={`badge ${mov.tipo === "entrada" ? "entrada" : "salida"}`}>
                      {mov.tipo === "entrada" ? "Entrada" : "Salida"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <p>No hay movimientos recientes</p>
          </div>
        )}
      </div>
    </Container>
  );
}

const Container = styled.div`
  ${tarjeta}

  .tarjeta-cuerpo {
    overflow: auto;
  }
  .movimientos {
    width: 100%;
    min-width: 420px;
    border-collapse: collapse;
    font-size: 13px;

    th {
      position: sticky;
      top: 0;
      background: ${({ theme }) => theme.bgtotal};
      padding: 0 8px 8px;
      text-align: left;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${({ theme }) => theme.textsecundario};
      border-bottom: 1px solid ${({ theme }) => theme.color2};
      white-space: nowrap;
    }
    td {
      padding: 7px 8px;
      border-bottom: 1px solid ${({ theme }) => theme.color2};
      white-space: nowrap;
    }
    tr:last-child td {
      border-bottom: 0;
    }
    th:first-child,
    td:first-child {
      padding-left: 0;
    }
    th:last-child,
    td:last-child {
      padding-right: 0;
    }
    .num {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .fin {
      text-align: right;
    }
    .fuerte {
      font-weight: 600;
    }
    .tenue {
      color: ${({ theme }) => theme.textsecundario};
    }
  }
`;
