import {
  CartesianGrid,
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import styled, { useTheme } from "styled-components";
import { FaChartLine } from "react-icons/fa6";
import { v } from "../../../styles/variables";
import { tarjeta } from "../../../styles/tarjeta";
import { EncabezadoTarjeta } from "./EncabezadoTarjeta";

export function CardPedidosFecha({ data = [], loading }) {
  const theme = useTheme();
  const chartData = data.map((item) => ({
    mes: item.mes,
    pedidos: item.cantidad,
  }));
  const total = chartData.reduce((suma, item) => suma + (item.pedidos || 0), 0);

  return (
    <Container>
      <EncabezadoTarjeta
        icono={FaChartLine}
        titulo="Pedidos por mes"
        subtitulo={`${total} pedidos en el año`}
      />
      {loading ? (
        <div className="loading">
          <p>Cargando...</p>
        </div>
      ) : chartData.length > 0 ? (
        <div className="grafica">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={theme.color2} strokeDasharray="3 3" />
              <XAxis
                dataKey="mes"
                axisLine={false}
                tickLine={false}
                height={22}
                tick={{ fontSize: 12, fill: theme.textsecundario }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={28}
                allowDecimals={false}
                tick={{ fontSize: 12, fill: theme.textsecundario }}
                domain={[0, "dataMax"]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme.bgtotal,
                  border: `1px solid ${theme.color2}`,
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
                formatter={(value) => [value, "Pedidos"]}
                labelStyle={{ color: theme.text, fontWeight: 600 }}
              />
              <Line
                type="monotone"
                dataKey="pedidos"
                stroke={v.colorBotones}
                strokeWidth={2.5}
                dot={{ fill: theme.bgtotal, stroke: v.colorBotones, strokeWidth: 2, r: 3 }}
                activeDot={{ r: 5, fill: v.colorBotones }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="empty">
          <p>No hay datos de pedidos disponibles</p>
        </div>
      )}
    </Container>
  );
}

const Container = styled.div`
  ${tarjeta}
  min-height: 240px;

  .grafica {
    flex: 1;
    min-height: 180px;
  }
`;
