import styled from "styled-components";
import { useEffect } from "react";
import { CardSmall } from "../organismos/cards/CardSmall";
import { CardPedidosFecha } from "../organismos/cards/CardPedidosFecha";
import { useDashboardStore } from "../../store/DashboardStore";
import { CardEntradas } from "../organismos/cards/CardEntradas";
import { CardCaducar } from "../organismos/cards/CardCaducar";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import {
  FaBox,
  FaBoxesStacked,
  FaChartLine,
  FaFileInvoiceDollar,
  FaTags,
} from "react-icons/fa6";

const fecha = new Date().toLocaleDateString("es-MX", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
const hoy = fecha.charAt(0).toUpperCase() + fecha.slice(1);
import { Device } from "../../styles/breakpoints";
import { CardPedidosActivos } from "../organismos/cards/CardPediosActivos";
import { CardMovimientos } from "../organismos/cards/CardMovimientos";

export function DashboardTemplate() {
  const {
    dataVentas,
    dataRacks,
    dataCompras,
    dataProductos,
    dataCaducar,
    dataPedidosActivos,
    dataMovimientos,
    dataPedidosFecha,
    dataEntradas,
    loadingVentas,
    loadingRacks,
    loadingCompras,
    loadingProductos,
    loadingCaducar,
    loadingPedidosActivos,
    loadingMovimientos,
    loadingPedidosFecha,
    loadingEntradas,
    cargarDatosDashboard,
  } = useDashboardStore();

  useEffect(() => {
    cargarDatosDashboard();
  }, [cargarDatosDashboard]);

  return (
    <Container>
      <EncabezadoPagina icono={FaChartLine} titulo="Dashboard" subtitulo={hoy} />

      <section className="resumen">
        <CardSmall
          icono={FaFileInvoiceDollar}
          titulo="Ventas"
          subtitulo="Por marca"
          data={dataVentas}
          loading={loadingVentas}
          emptyMessage="No hay ventas registradas"
        />
        <CardSmall
          icono={FaBoxesStacked}
          titulo="Racks"
          subtitulo="Por marca"
          data={dataRacks}
          loading={loadingRacks}
          emptyMessage="No hay racks registrados"
        />
        <CardSmall
          icono={FaBox}
          titulo="Cajas"
          subtitulo="Por marca"
          data={dataCompras}
          loading={loadingCompras}
          emptyMessage="No hay compras registradas"
        />
        <CardSmall
          icono={FaTags}
          titulo="Productos"
          subtitulo="Por marca"
          data={dataProductos}
          loading={loadingProductos}
          emptyMessage="No hay productos registrados"
        />
      </section>

      <section className="detalle">
        <CardCaducar
          data={dataCaducar}
          loading={loadingCaducar}
          emptyMessage="No hay productos por caducar"
        />
        <CardPedidosActivos
          data={dataPedidosActivos}
          loading={loadingPedidosActivos}
          emptyMessage="No hay pedidos activos"
        />
        <div className="ancho">
          <CardMovimientos data={dataMovimientos} loading={loadingMovimientos} />
        </div>
      </section>

      <section className="graficas">
        <CardPedidosFecha data={dataPedidosFecha} loading={loadingPedidosFecha} />
        <CardEntradas data={dataEntradas} loading={loadingEntradas} />
      </section>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  box-sizing: border-box;

  section {
    display: grid;
    gap: 16px;
    grid-template-columns: minmax(0, 1fr);
  }
  .detalle > *,
  .graficas > * {
    min-height: 260px;
  }

  @media (min-width: 360px) {
    .resumen {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media ${Device.tablet} {
    min-height: 100vh;
    padding: 24px 24px 24px 0;
    .detalle {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      .ancho {
        grid-column: span 2;
      }
    }
    .graficas {
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    }
  }

  @media ${Device.desktop} {
    .resumen {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .detalle {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      height: 280px;
      > * {
        min-height: 0;
      }
    }
    .graficas {
      grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
    }
  }
`;
