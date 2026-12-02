import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import styled, { useTheme } from "styled-components";
import { FaTruckRampBox } from "react-icons/fa6";
import { tarjeta } from "../../../styles/tarjeta";
import { EncabezadoTarjeta } from "./EncabezadoTarjeta";

const COLORS = ["#4F46E5", "#818CF8", "#C7D2FE", "#312E81", "#A5B4FC", "#6366F1"];

export function CardEntradas({ data, loading }) {
  const theme = useTheme();
  const chartData = data?.data || [];
  const total = data?.total || 0;

  return (
    <Container>
      <EncabezadoTarjeta icono={FaTruckRampBox} titulo="Entradas" subtitulo="Esta semana, por marca" />

      {loading ? (
        <div className="loading">
          <p>Cargando...</p>
        </div>
      ) : chartData.length > 0 ? (
        <div className="contenido">
          <div className="dona">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="cantidad"
                  nameKey="nombre"
                  innerRadius="68%"
                  outerRadius="100%"
                  // A gap only makes sense between two or more slices.
                  paddingAngle={chartData.length > 1 ? 2 : 0}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={entry.nombre} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme.bgtotal,
                    border: `1px solid ${theme.color2}`,
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(value, name) => [value, name]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="centro" aria-hidden="true">
              <strong>{total}</strong>
              <span>{total === 1 ? "entrada" : "entradas"}</span>
            </div>
          </div>
          <ul className="leyenda">
            {chartData.map((entry, index) => (
              <li key={entry.nombre}>
                <i style={{ background: COLORS[index % COLORS.length] }} />
                <span>{entry.nombre}</span>
                <b>{entry.cantidad}</b>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="empty">
          <p>No hay entradas esta semana</p>
        </div>
      )}
    </Container>
  );
}

const Container = styled.div`
  ${tarjeta}
  min-height: 240px;

  .contenido {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .dona {
    position: relative;
    flex: 1;
    min-height: 120px;
  }
  .centro {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    text-align: center;
    pointer-events: none;
    strong {
      font-size: 22px;
      line-height: 1;
    }
    span {
      font-size: 12px;
      color: ${({ theme }) => theme.textsecundario};
    }
  }
  .leyenda {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 4px;
    font-size: 12px;
    li {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    i {
      width: 8px;
      height: 8px;
      border-radius: 2px;
    }
    span {
      flex: 1;
      color: ${({ theme }) => theme.textsecundario};
    }
  }
`;
