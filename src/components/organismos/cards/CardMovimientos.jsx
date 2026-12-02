import { CardSmall } from "./CardSmall";

export function CardMovimientos({ data, loading }) {
  return (
    <CardSmall
      titulo="Movimientos Recientes"
      loading={loading}
      emptyMessage="No hay movimientos recientes"
      className="span-2"
      headerJustify="center"
    >
      {data.length > 0 ? (
        <div className="movimientos-table">
          <div className="table-header">
            <span># Codigo</span>
            <span>Cantidad</span>
            <span>Almacén</span>
            <span>Día</span>
            <span>Tipo</span>
          </div>
          {data.map((mov, index) => (
            <div key={index} className="table-row">
              <span className="pedido">{mov.pedido}</span>
              <span className="cantidad">{mov.cantidad}</span>
              <span className="almacen">{mov.marca}</span>
              <span className="dia">{mov.dia}</span>
              <span className={`tipo ${mov.tipo}`}>
                {mov.tipo === "entrada" ? "entrada" : "salida"}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>No hay movimientos recientes</p>
        </div>
      )}
    </CardSmall>
  );
}

