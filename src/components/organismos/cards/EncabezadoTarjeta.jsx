/** Header shared by dashboard cards: icon tile, title, optional subtitle and slot. */
export function EncabezadoTarjeta({ icono: Icono, titulo, subtitulo, children }) {
  return (
    <div className="tarjeta-header">
      {Icono && (
        <span className="tarjeta-icono" aria-hidden="true">
          <Icono />
        </span>
      )}
      <div className="tarjeta-titulos">
        <h2>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </div>
      {children}
    </div>
  );
}
