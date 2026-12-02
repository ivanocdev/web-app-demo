import { useEffect, useState } from "react";
import styled from "styled-components";
import { BotonCerrar } from "../../moleculas/BotonCerrar";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Spinner, supabase } from "../../../index";
import { Btnsave, useUsuariosStore, UsuarioForm } from "../../../index";
import { v } from "../../../styles/variables";

export function RegistrarUsuario({
  onClose,
  dataSelect,
  accion,
  setIsExploding,
}) {
  const { editarUsuario, crearUsuarioCompleto } =
    useUsuariosStore();
  const [isPending, setIsPending] = useState(false);
  const [roles, setRoles] = useState([]);
  const queryClient = useQueryClient();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const { mutate: doEditar } = useMutation({
    mutationFn: editarUsuario,
    mutationKey: ["editar usuario"],
    onError: (err) => {
      console.error("Error al editar usuario:", err);
      setIsPending(false);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mostrar todos usuarios"] });
      cerrarFormulario();
      setIsPending(false);
    },
  });

  const handlesub = (data) => {
    setIsPending(true);

    if (accion === "Editar") {
      const usuarioData = {
        ...data,
        id: dataSelect.id,
        fecharegistro: dataSelect.fecharegistro,
      };
      doEditar(usuarioData);
    } else {
      doCrearCompleto(data);
    }
  };

  const { mutate: doCrearCompleto } = useMutation({
    mutationFn: crearUsuarioCompleto,
    mutationKey: ["crear usuario completo"],
    onError: (err) => {
      console.error("Error al crear usuario:", err);
      setIsPending(false);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mostrar todos usuarios"] });
      cerrarFormulario();
      setIsPending(false);
    },
  });

  const cerrarFormulario = () => {
    onClose();
    if (setIsExploding) setIsExploding(true);
  };

  useEffect(() => {
    async function cargarDatos() {
      const [rolesData] = await Promise.all([
        supabase.from("roles").select("*").order("nombre"),
      ]);

      setRoles(rolesData.data || []);
    }
    cargarDatos();
  }, []);

  useEffect(() => {
    if (accion === "Editar") {
      reset({
        nombres: dataSelect.nombres || "",
        telefono: dataSelect.telefono || "",
        correo: dataSelect.correo || "",
        direccion: dataSelect.direccion || "",
        id_rol: dataSelect.id_rol ?? dataSelect.roles?.id ?? "",
        estado: dataSelect.estado || "ACTIVO",
      });
    } else {
      reset({
        nombres: "",
        telefono: "",
        correo: "",
        direccion: "",
        id_rol: "",
        estado: "ACTIVO",
      });
    }
    // Runs again once the roles arrive: a <select> can only show the saved
    // value when its option already exists.
  }, [accion, dataSelect, reset, roles]);

  return (
    <Container>
      {isPending ? (
        <Spinner />
      ) : (
        <div className="sub-contenedor">
          <div className="headers">
            <section>
              <h1>
                {accion === "Editar"
                  ? "Editar usuario"
                  : "Registrar nuevo usuario"}
              </h1>
            </section>
            <section>
              <BotonCerrar onClick={onClose} />
            </section>
          </div>

          <form className="formulario" onSubmit={handleSubmit(handlesub)}>
            <UsuarioForm
              register={register}
              errors={errors}
              roles={roles}
              dataSelect={dataSelect}
              accion={accion}
            />

            <div style={{ marginTop: "24px" }}>
              <Btnsave icono={<v.iconoguardar />} titulo="Guardar" width="100%" />
            </div>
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
    position: relative;
    width: 600px;
    max-width: 90%;
    border-radius: 16px;
    background: ${({ theme }) => theme.bgtotal};
    box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.35);
    padding: 20px 24px 24px;
    z-index: 100;
    max-height: 90vh;
    overflow-y: auto;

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
