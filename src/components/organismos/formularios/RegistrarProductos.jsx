import {
  useEffect,
  useState,
} from "react";
import styled from "styled-components";
import { BotonCerrar } from "../../moleculas/BotonCerrar";
import { v } from "../../../styles/variables";
import {
  InputText,
  Btnsave,
  useProductosStore,
  ConvertirCapitalize,
  Spinner,
} from "../../../index";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "../../../index";

export function RegistrarProductos({
  onClose,
  dataSelect,
  accion,
  setIsExploding,
}) {
  const { insertarProductos, editarProducto } = useProductosStore();
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const { mutate: doInsertar } = useMutation({
    mutationFn: insertar,
    mutationKey: ["insertar productos"],
    onError: () => {
      setIsPending(false);
    },
    onSuccess: () => {
      cerrarFormulario();
      setIsPending(false);
    },
  });

  const handlesub = (data) => {
    setIsPending(true);
    doInsertar(data);
  };

  const cerrarFormulario = () => {
    onClose();
    setIsExploding(true);
  };

  async function insertar(data) {
    const producto = {
      codigo: data.codigo,
      nombre: ConvertirCapitalize(data.nombre),
      marca_id: data.marca_id || null,
      cajas: data.cajas ? parseInt(data.cajas) : null,
      cantidad: data.cantidad ? parseInt(data.cantidad) : null,
      racks: data.racks || null,
    };

    if (accion === "Editar") {
      producto.id = dataSelect.id;
      await editarProducto(producto);
    } else {
      await insertarProductos(producto);
    }
  }

  const [marcas, setMarcas] = useState([]);

  const [, setRacks] = useState([]);

  useEffect(() => {
    async function cargarMarcas() {
      const { data } = await supabase.from("marcas").select("*");
      setMarcas(data);
    }
    cargarMarcas();

    async function cargarRacks() {
      const { data } = await supabase.from("racks").select("*");
      setRacks(data);
    }

    cargarRacks();
  }, []);

  useEffect(() => {
    if (accion === "Editar") {
      reset({
        codigo: dataSelect.codigo,
        nombre: dataSelect.nombre,
        // The list query brings the brand as a relation (marcas.id).
        marca_id: dataSelect.marca_id ?? dataSelect.marcas?.id ?? "",
        cajas: dataSelect.cajas,
        cantidad: dataSelect.cantidad,
        racks: dataSelect.racks,
      });
    } else {
      reset({
        codigo: "",
        nombre: "",
        marca_id: "",
        cajas: "",
        cantidad: "",
        racks: "",
      });
    }
    // Runs again once the marcas arrive: a <select> can only show the saved
    // value when its option already exists.
  }, [accion, dataSelect, reset, marcas]);

  return (
    <Container>
      {isPending ? (
        <Spinner />
      ) : (
        <div className="sub-contenedor">
          <div className="headers">
            <section>
              <h1>
                {accion == "Editar"
                  ? "Editar producto"
                  : "Registrar nuevo producto"}
              </h1>
            </section>

            <section>
              <BotonCerrar onClick={onClose} />
            </section>
          </div>

          <form className="formulario" onSubmit={handleSubmit(handlesub)}>
            <section className="form-subcontainer">
              <article>
                <InputText>
                  <input
                    className="form__field"
                    type="text"
                    placeholder="Código"
                    {...register("codigo", {
                      required: true,
                    })}
                  />
                  <label className="form__label">Código</label>
                  {errors.codigo?.type === "required" && <p>Campo requerido</p>}
                </InputText>
              </article>

              <article>
                <InputText>
                  <input
                    className="form__field"
                    type="text"
                    placeholder="Nombre"
                    {...register("nombre", {
                      required: true,
                    })}
                  />
                  <label className="form__label">Nombre</label>
                  {errors.nombre?.type === "required" && <p>Campo requerido</p>}
                </InputText>
              </article>

              <article>
                <InputText>
                  <select
                    className="form__field"
                    {...register("marca_id", {
                      valueAsNumber: true,
                      required: false,
                    })}
                    defaultValue={dataSelect?.marca_id || ""}
                  >
                    <option value="">Seleccione una marca</option>
                    {marcas &&
                      marcas.map((marca) => (
                        <option key={marca.id} value={marca.id}>
                          {marca.nombre}
                        </option>
                      ))}
                  </select>
                  <label className="form__label">Marca</label>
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
    max-width: 85%;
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

    .formulario {
      .form-subcontainer {
        gap: 20px;
        display: flex;
        flex-direction: column;
      }
    }
  }
`;
