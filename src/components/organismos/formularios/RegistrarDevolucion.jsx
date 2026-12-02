import { useState } from "react";
import styled from "styled-components";
import { BotonCerrar } from "../../moleculas/BotonCerrar";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Spinner } from "../../../index";
import { Btnsave, PdfUploader } from "../../../index";
import { FaRotateLeft } from "react-icons/fa6";
import { usePdfReader } from "../../../hooks/usePdfReader";
import { insertDevolucionWithProducts } from "../../../services/devolucionService";
import Swal from "sweetalert2";
import { validarProductosEnMarca } from "../../../services/devolucionService";

export function RegistrarDevolucion({ onClose, setIsExploding }) {
  const [isPending, setIsPending] = useState(false);
  const queryClient = useQueryClient();

  const {
    pdfFile,
    pdfPreview,
    extractedData: pdfData,
    isProcessing: isPdfProcessing,
    processPdfFile,
  } = usePdfReader();

  const { mutate: doInsertarDevolucion } = useMutation({
    mutationFn: () => insertDevolucionWithProducts(pdfData, pdfFile),
    mutationKey: ["insertar devolucion piso"],
    onError: (err) => {
      console.error("Error al procesar devolución:", err);
      setIsPending(false);
    },
    onSuccess: () => {
      Swal.fire({
        icon: "success",
        title: "¡Devolución registrada!",
        text: "La devolución se ha procesado correctamente.",
        timer: 2000,
        showConfirmButton: false,
      });

      queryClient.invalidateQueries({ queryKey: ["mostrar ventas"] });
      queryClient.invalidateQueries({ queryKey: ["mostrar piso"] });
      cerrarFormulario();
      setIsPending(false);
    },
  });

  const procesarDevolucion = async () => {
    if (!pdfData || !pdfData.productos || pdfData.productos.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "No hay datos",
        text: "Por favor, sube un PDF válido con productos para procesar.",
      });
      return;
    }

    if (!pdfFile) {
      Swal.fire({
        icon: "warning",
        title: "Archivo requerido",
        text: "Se necesita el archivo PDF para procesar la devolución.",
      });
      return;
    }

    setIsPending(true);

    const productos = pdfData.productos;
    const codigosNoEncontrados = await validarProductosEnMarca(productos);

    if (codigosNoEncontrados.length > 0) {
      const mensaje =
        codigosNoEncontrados.length === 1
          ? `El producto ${codigosNoEncontrados[0]} no se ha encontrado en la marca.`
          : `Los productos ${codigosNoEncontrados.join(
              ", "
            )} no se han encontrado en la marca.`;

      const { isConfirmed } = await Swal.fire({
        title: "¿Deseas continuar?",
        text: `${mensaje} ¿Deseas ignorarlos y continuar?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Ignorar y continuar",
        cancelButtonText: "Cancelar",
      });

      if (!isConfirmed) {
        setIsPending(false);
        return;
      }

      pdfData.productos = productos.filter(
        (p) => !codigosNoEncontrados.includes(p.codigo)
      );

      if (pdfData.productos.length === 0) {
        Swal.fire(
          "Sin productos válidos",
          "No queda ningún producto para procesar.",
          "info"
        );
        setIsPending(false);
        return;
      }
    }

    doInsertarDevolucion();
  };

  const cerrarFormulario = () => {
    onClose();
    if (setIsExploding) setIsExploding(true);
  };

  const handleFileSelect = async (file) => {
    try {
      await processPdfFile(file);
    } catch (error) {
      console.error("Error procesando archivo PDF:", error);
      Swal.fire({
        icon: "error",
        title: "Error procesando PDF",
        text: "Hubo un problema al leer el archivo PDF. Verifica que sea un archivo válido.",
      });
    }
  };

  return (
    <Container>
      {isPending ? (
        <Spinner />
      ) : (
        <div className="sub-contenedor">
          <div className="headers">
            <section>
              <h1>Registrar devolución</h1>
            </section>
            <section>
              <BotonCerrar onClick={onClose} />
            </section>
          </div>

          <p className="ayuda">
            Sube la factura de la devolución. Los productos que aparezcan en
            ella regresan al inventario como producto en piso.
          </p>

          <div style={{ marginBottom: "20px" }}>
            <PdfUploader
              onFileSelect={handleFileSelect}
              pdfPreview={pdfPreview}
              isProcessing={isPdfProcessing}
            />
          </div>

          <Btnsave
            type="button"
            funcion={procesarDevolucion}
            icono={<FaRotateLeft />}
            titulo="Procesar devolución"
            width="100%"
            disabled={!pdfData || !pdfData.productos || !pdfFile}
          />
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

    .ayuda {
      margin: -8px 0 16px;
      font-size: 14px;
      line-height: 1.5;
      color: ${({ theme }) => theme.textsecundario};
    }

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
