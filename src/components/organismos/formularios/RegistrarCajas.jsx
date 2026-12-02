import { useEffect, useState } from "react";
import styled from "styled-components";
import { BotonCerrar } from "../../moleculas/BotonCerrar";
import { v } from "../../../styles/variables";
import { InputText, Btnsave, Spinner } from "../../../index";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "../../../index";
import { useCajasStore } from "../../../store/useCajasStore";
import { useParams } from "react-router-dom";

export function RegistrarCajas({
  onClose,
  dataSelect,
  accion,
  setIsExploding,
  refreshCajas,
  setAccion,
  setdataSelect,
}) {
  const { guardarRegistro } = useCajasStore();
  const [isPending, setIsPending] = useState(false);
  const [tipoRegistro, setTipoRegistro] = useState("caja");
  const { productoId } = useParams();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const { mutate: doGuardar } = useMutation({
    mutationFn: (dataForm) =>
      guardarRegistro({
        dataForm,
        accion,
        productoId,
        dataSelect,
        tipoRegistro,
      }),
    mutationKey: ["guardar registro", accion, dataSelect?.id, tipoRegistro],
    onError: () => {
      setIsPending(false);
    },
    onSuccess: () => {
      setIsPending(false);
      setIsExploding(true);
      refreshCajas();
      setTimeout(() => cerrarFormulario(), 1000);
    },
  });

  const handlesub = (data) => {
    setIsPending(true);
    doGuardar(data);
  };

  const cerrarFormulario = () => {
    onClose();
    setIsExploding(true);
    setAccion("");
    setdataSelect([]);
    setTipoRegistro("caja");
  };

  const [, setProducto] = useState(null);
  const [racks, setRacks] = useState([]);

  useEffect(() => {
    async function cargarDatos() {
      const { data: productoData } = await supabase
        .from("productos")
        .select("marca_id")
        .eq("id", productoId)
        .single();

      setProducto(productoData);

      let query = supabase.from("racks").select("*");

      if (accion === "Editar" && dataSelect?.rack_id) {
        query = query.or(`ocupado.eq.false,id.eq.${dataSelect.rack_id}`);
      } else {
        query = query.eq("ocupado", false);
      }

      const { data: racksData } = await query
        .order("nivel", { ascending: true })
        .order("lado", { ascending: true })
        .order("posicion", { ascending: true });

      const racksOrdenados = racksData?.sort((a, b) => {
        if (a.nivel !== b.nivel) {
          return a.nivel.localeCompare(b.nivel);
        }
        if (a.lado !== b.lado) {
          return parseInt(a.lado) - parseInt(b.lado);
        }
        return parseInt(a.posicion) - parseInt(b.posicion);
      });
      setRacks(racksOrdenados || []);
    }

    cargarDatos();
  }, [productoId, accion, dataSelect]);

  useEffect(() => {
    if (accion === "Editar" && dataSelect) {
      setTipoRegistro(dataSelect.tipo || "caja");

      reset({
        cantidad: dataSelect?.cantidad || "",
        fecha_caducidad: dataSelect?.fecha_caducidad || "",
        rack_id: dataSelect?.rack_id ? String(dataSelect.rack_id) : "",
        codigo_barras: dataSelect?.codigo_barras || "",
      });
    } else {
      reset({
        cantidad: "",
        fecha_caducidad: "",
        rack_id: "",
        codigo_barras: "",
      });
    }
  }, [accion, dataSelect, reset, racks]);

  const getTitulo = () => {
    const tipoTexto =
      tipoRegistro === "caja"
        ? "caja"
        : tipoRegistro === "suelto"
        ? "producto suelto"
        : "producto en piso";

    return accion === "Editar"
      ? `Editar ${tipoTexto}`
      : `Registrar ${tipoTexto}`;
  };

  return (
    <Container>
      {isPending ? (
        <Spinner />
      ) : (
        <div className="sub-contenedor">
          <div className="headers">
            <section>
              <h1>{getTitulo()}</h1>
            </section>
            <section>
              <BotonCerrar onClick={onClose} />
            </section>
          </div>

          {accion !== "Editar" && (
            <div className="tipo-selector">
              <h3>Tipo de registro</h3>
              <div className="tipo-buttons">
                <button
                  type="button"
                  className={tipoRegistro === "caja" ? "active" : ""}
                  onClick={() => setTipoRegistro("caja")}
                >
                  Caja
                </button>
                <button
                  type="button"
                  className={tipoRegistro === "suelto" ? "active" : ""}
                  onClick={() => setTipoRegistro("suelto")}
                >
                  Suelto
                </button>
                <button
                  type="button"
                  className={tipoRegistro === "piso" ? "active" : ""}
                  onClick={() => setTipoRegistro("piso")}
                >
                  En piso
                </button>
              </div>
            </div>
          )}

          <form className="formulario" onSubmit={handleSubmit(handlesub)}>
            <section className="form-subcontainer">
              <article>
                <InputText>
                  <input
                    className="form__field"
                    type="number"
                    placeholder="Cantidad"
                    {...register("cantidad", { required: true })}
                  />
                  <label className="form__label">Cantidad</label>
                  {errors.cantidad && <p>Campo requerido</p>}
                </InputText>
              </article>

              <article>
                <InputText>
                  <input
                    className="form__field"
                    type="date"
                    {...register("fecha_caducidad")}
                  />
                  <label className="form__label">Fecha de caducidad</label>
                </InputText>
              </article>

              {(tipoRegistro === "caja" ||
                (accion === "Editar" && dataSelect?.tipo === "caja")) && (
                <article>
                  <InputText>
                    <select
                      className="form__field"
                      {...register("rack_id", {
                        required: false,
                      })}
                    >
                      <option value="">Seleccione un rack</option>
                      {racks.map((rack) => (
                        <option key={rack.id} value={rack.id}>
                          {rack.codigo_rack}
                        </option>
                      ))}
                    </select>
                    <label className="form__label">Rack</label>
                    {errors.rack_id && <p>Campo requerido</p>}
                  </InputText>
                </article>
              )}

              <article>
                <InputText>
                  <input
                    className="form__field"
                    type="text"
                    placeholder="Código de barras"
                    {...register("codigo_barras")}
                  />
                  <label className="form__label">Código de barras</label>
                </InputText>
              </article>

              <Btnsave
                icono={<v.iconoguardar />}
                titulo="Guardar"
                bgcolor={v.colorBotones}
              />
            </section>
          </form>
        </div>
      )}
    </Container>
  );
}

const Container = styled.div`
  transition: 0.5s;
  top: 0;
  left: 0;
  position: fixed;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  width: 100%;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  z-index: 1000;

  .sub-contenedor {

    box-sizing: border-box;
    max-height: calc(100vh - 32px);
    overflow-y: auto;
    position: relative;
    width: 500px;
    max-width: 90%;
    border-radius: 16px;
    background: ${({ theme }) => theme.bgtotal};
    box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.35);
    padding: 20px 24px 24px;
    z-index: 100;

    .headers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      h1 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
      }
      span {
        font-size: 20px;
        cursor: pointer;
      }
    }

    .tipo-selector {
      margin-bottom: 20px;

      h3 {
        margin: 0 0 8px;
        font-size: 13px;
        font-weight: 600;
        color: ${({ theme }) => theme.textsecundario};
      }

      /* Same segmented control as "Nueva venta" (PDF / Excel). */
      .tipo-buttons {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 4px;
        padding: 4px;
        border-radius: 10px;
        background: ${({ theme }) => theme.bgtotalFuerte};
        border: 1px solid ${({ theme }) => theme.color2};

        button {
          height: 36px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: ${({ theme }) => theme.textsecundario};
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.15s, color 0.15s;

          &:hover {
            color: ${({ theme }) => theme.text};
          }

          &.active {
            background: ${({ theme }) => theme.bgtotal};
            color: ${({ theme }) => theme.text};
            box-shadow: 0 1px 2px rgba(16, 24, 40, 0.12);
          }
          &:focus-visible {
            outline: 2px solid ${v.colorBotones};
          }
        }
      }
    }

    .formulario {
      .form-subcontainer {
        gap: 20px;
        display: flex;
        flex-direction: column;
      }
    }
  }
`;
