import styled from "styled-components";
import { Btnsave, Buscador, TablaProductosVenta } from "../../index";
import { EncabezadoPagina } from "../moleculas/EncabezadoPagina";
import { pageLayout } from "../../styles/pageLayout";
import { FaClipboardList, FaUserPlus } from "react-icons/fa6";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AsignarResponsable } from "../organismos/formularios/AsignarResponsable";
import { useVentasStore } from "../../index";
import { supabase } from "../../index";

export function ProductosVentaTemplate({
  detalleVenta,
  showBackButton = false,
  backRoute = "/",
  ventaId,
}) {
  const navigate = useNavigate();
  const [openRegistro, SetopenRegistro] = useState(false);
  const [accion, setAccion] = useState("");
  const [dataSelect, setdataSelect] = useState([]);
  const [buscador, setBuscador] = useState("");

  const [responsableActual, setResponsableActual] = useState(null);
  const [ayudantesActuales, setAyudantesActuales] = useState([]);

  const { mostrarAyudantesVenta } = useVentasStore();

  const [estadoVenta, setEstadoVenta] = useState(null);
  const [codigoVenta, setCodigoVenta] = useState(null);

  useEffect(() => {
    async function cargarEquipoAsignado() {
      if (ventaId) {
        try {
          const { data: ventaData } = await supabase
            .from("ventas")
            .select(
              `
              id,
              usuario,
              estado,
              codigo,
              usuarios(id, nombres, id_auth)
            `
            )
            .eq("id", ventaId)
            .single();

          setEstadoVenta(ventaData?.estado);
          setCodigoVenta(ventaData?.codigo);

          if (ventaData?.usuarios) {
            setResponsableActual({
              id_auth: ventaData.usuario,
              nombres: ventaData.usuarios.nombres,
              id: ventaData.usuarios.id,
            });
          }

          const ayudantes = await mostrarAyudantesVenta(ventaId);
          setAyudantesActuales(ayudantes);
        } catch (error) {
          console.error("Error cargando equipo:", error);
        }
      }
    }

    cargarEquipoAsignado();
  }, [ventaId, mostrarAyudantesVenta]);

  function nuevoRegistro() {
    SetopenRegistro(!openRegistro);
    setAccion("Nuevo");
    setdataSelect([]);
  }

  return (
    <Container>
      {openRegistro && (
        <AsignarResponsable
          onClose={() => SetopenRegistro(!openRegistro)}
          dataSelect={dataSelect}
          accion={accion}
          marcaId={
            detalleVenta?.[0]?.marca_id ||
            detalleVenta?.[0]?.productos?.marca_id
          }
          ventaId={ventaId}
          responsableActual={responsableActual}
          ayudantesActuales={ayudantesActuales}
          onEquipoAsignado={(nuevoResponsable, nuevosAyudantes) => {
            setResponsableActual(nuevoResponsable);
            setAyudantesActuales(nuevosAyudantes);
          }}
        />
      )}

      <EncabezadoPagina
        icono={FaClipboardList}
        titulo="Productos del pedido"
        subtitulo={codigoVenta ? `Pedido ${codigoVenta}` : undefined}
        onVolver={showBackButton ? () => navigate(backRoute) : undefined}
      />

      <section className="main">
        <section className="header">
          <div className="toolbar-busqueda">
            <Buscador setBuscador={setBuscador} />
          </div>
          {estadoVenta !== "Devolucion" && (
            <div className="toolbar-acciones">
              <Btnsave
                funcion={nuevoRegistro}
                type="button"
                titulo="Asignar Equipo"
                icono={<FaUserPlus />}
              />
            </div>
          )}
        </section>

        <section
          className={`equipo-info ${
            estadoVenta === "Devolucion" ? "disabled" : ""
          }`}
        >
          <div className="equipo-card">
            <div className="equipo-content">
              <div className="responsable">
                <strong>Responsable:</strong>{" "}
                <span>{responsableActual?.nombres || "Sin asignar"}</span>
              </div>
              <div className="ayudantes">
                <strong>Ayudantes:</strong>
                {ayudantesActuales.length > 0 ? (
                  <ul className="quitar">
                    {ayudantesActuales.map((ayudante, index) => (
                      <li key={index}>
                        {ayudante.usuarios?.nombres || "Nombre no disponible"}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span> Sin ayudantes asignados</span>
                )}
              </div>
            </div>
          </div>
        </section>

        <TablaProductosVenta
          buscador={buscador}
          data={detalleVenta}
          SetopenRegistro={SetopenRegistro}
          setdataSelect={setdataSelect}
          setAccion={setAccion}
          ventaId={ventaId}
          estadoVenta={estadoVenta}
          codigoVenta={codigoVenta}
        />
      </section>
    </Container>
  );
}

const Container = styled.div`
  ${pageLayout}

  .equipo-info {
    padding: 10px 16px;
    border-bottom: 1px solid ${({ theme }) => theme.color2};
    font-size: 14px;

    &.disabled {
      opacity: 0.6;
      pointer-events: none;
    }

    .equipo-content {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 32px;
    }
    strong {
      color: ${({ theme }) => theme.text};
      font-weight: 600;
    }
    span,
    li {
      color: ${({ theme }) => theme.textsecundario};
    }
    .ayudantes {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .quitar {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 6px;
      margin: 0;
      padding: 0;
      list-style: none;
      li:not(:last-child)::after {
        content: ",";
      }
    }
  }
`;
