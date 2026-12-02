import { useEffect, useState } from "react";
import styled from "styled-components";
import { FiDownload } from "react-icons/fi";
import { BotonCerrar } from "../../moleculas/BotonCerrar";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Spinner, supabase } from "../../../index";
import {
  Btnsave,
  useVentasStore,
  VentaForm,
  PdfUploader,
} from "../../../index";
import { v } from "../../../styles/variables";
import { ExcelUploader } from "../../moleculas/ExcelUploader";

import { usePdfReader } from "../../../hooks/usePdfReader";
import { useExcelReader } from "../../../hooks/useExcelReader";
import {
  insertVentaWithProducts,
  insertVentaWithExcelProducts,
} from "../../../services/ventaService";

export function RegistrarVenta({
  onClose,
  dataSelect,
  accion,
  setIsExploding,
}) {
  const { insertarVenta } = useVentasStore();
  const [isPending, setIsPending] = useState(false);
  const [marcas, setMarcas] = useState([]);
  const [uploadType, setUploadType] = useState("pdf");
  const queryClient = useQueryClient();

  const {
    pdfFile,
    pdfPreview,
    extractedData: pdfData,
    isProcessing: isPdfProcessing,
    processPdfFile,
  } = usePdfReader();

  const {
    excelFile,
    excelPreview,
    extractedData: excelData,
    isProcessing: isExcelProcessing,
    processExcelFile,
  } = useExcelReader();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
  } = useForm();

  const { mutate: doInsertarPdf } = useMutation({
    mutationFn: (data) =>
      insertVentaWithProducts({ ...data, pdfFile }, pdfData, insertarVenta),
    mutationKey: ["insertar venta pdf"],
    onError: (err) => {
      console.error("Error al insertar venta con PDF:", err);
      setIsPending(false);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mostrar ventas"] });
      cerrarFormulario();
      setIsPending(false);
    },
  });

  const { mutate: doInsertarExcel } = useMutation({
    mutationFn: (data) =>
      insertVentaWithExcelProducts(data, excelData, insertarVenta, excelFile),
    mutationKey: ["insertar venta excel"],
    onError: (err) => {
      console.error("Error al insertar venta con Excel:", err);
      setIsPending(false);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mostrar ventas"] });
      cerrarFormulario();
      setIsPending(false);
    },
  });

  const handlesub = (data) => {
    setIsPending(true);

    if (uploadType === "excel" && excelData) {
      doInsertarExcel(data);
    } else if (uploadType === "pdf" && pdfData) {
      doInsertarPdf(data);
    } else {
      setIsPending(false);
      console.error("No hay datos para insertar");
    }
  };

  const cerrarFormulario = () => {
    onClose();
    if (setIsExploding) setIsExploding(true);
  };

  const handleFileSelect = async (file) => {
    try {
      const data = await processPdfFile(file);
      autocompletarFormulario(data);
    } catch (error) {
      console.error("Error procesando archivo PDF:", error);
    }
  };

  const handleExcelSelect = async (file) => {
    try {
      const data = await processExcelFile(file);
      autocompletarFormulario(data);
    } catch (error) {
      console.error("Error procesando archivo Excel:", error);
    }
  };

  const autocompletarFormulario = (data) => {
    if (data) {
      if (data.pedidoNo) setValue("codigo", data.pedidoNo);
      if (data.cantidadProductos)
        setValue("cantidad_productos", data.cantidadProductos);
      if (data.cantidadTotal) setValue("cantidad_total", data.cantidadTotal);
      if (data.fecha) setValue("fecha", data.fecha);

      if (marcas.length > 0 && data.marca) {
        const marcaEncontrada = marcas.find((m) =>
          m.nombre.toLowerCase().includes(data.marca.toLowerCase())
        );
        if (marcaEncontrada) {
          setValue("marca_id", marcaEncontrada.id);
        }
      }
    }
  };

  useEffect(() => {
    async function cargarMarcas() {
      const { data } = await supabase.from("marcas").select("*");
      setMarcas(data || []);
    }
    cargarMarcas();
  }, []);

  useEffect(() => {
    if (accion === "Editar") {
      reset({
        codigo: dataSelect.codigo,
        marca_id: dataSelect.marca_id ?? dataSelect.marcas?.id ?? "",
        cantidad_productos: dataSelect.cantidad_productos,
        cantidad_total: dataSelect.cantidad_total,
        fecha: dataSelect.fecha
          ? new Date(dataSelect.fecha).toISOString().split("T")[0]
          : "",
      });
    } else {
      reset({
        codigo: "",
        marca_id: "",
        cantidad_productos: "",
        cantidad_total: "",
        fecha: "",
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
                {accion === "Editar" ? "Editar venta" : "Registrar nueva venta"}
              </h1>
            </section>
            <section>
              <BotonCerrar onClick={onClose} />
            </section>
          </div>

          {accion !== "Editar" && (
            <div style={{ marginBottom: "20px" }}>
              <div className="origen" role="tablist" aria-label="Origen del pedido">
                <button
                  type="button"
                  role="tab"
                  aria-selected={uploadType === "pdf"}
                  className={uploadType === "pdf" ? "activo" : ""}
                  onClick={() => setUploadType("pdf")}
                >
                  Factura PDF
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={uploadType === "excel"}
                  className={uploadType === "excel" ? "activo" : ""}
                  onClick={() => setUploadType("excel")}
                >
                  Archivo Excel
                </button>
              </div>

              {uploadType === "pdf" ? (
                <PdfUploader
                  onFileSelect={handleFileSelect}
                  pdfPreview={pdfPreview}
                  isProcessing={isPdfProcessing}
                />
              ) : (
                <ExcelUploader
                  onFileSelect={handleExcelSelect}
                  excelPreview={excelPreview}
                  isProcessing={isExcelProcessing}
                />
              )}
            </div>
          )}

          <form className="formulario" onSubmit={handleSubmit(handlesub)}>
            <VentaForm
              register={register}
              errors={errors}
              marcas={marcas}
              dataSelect={dataSelect}
              accion={accion}
            />
            <div className="acciones-formulario">
              {uploadType === "excel" && accion !== "Editar" && (
                <Btnsave
                  type="button"
                  variant="secondary"
                  funcion={() => {
                    const link = document.createElement("a");
                    link.href =
                      "/templates/formato-pedido.xlsx";
                    link.download = "formato-pedido.xlsx";
                    link.click();
                  }}
                  titulo="Descargar formato"
                  icono={<FiDownload />}
                />
              )}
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

    .pdf-upload-section {
      margin-bottom: 20px;
      .pdf-preview {
        margin-top: 10px;
        border: 1px solid #ddd;
        border-radius: 5px;
        overflow: hidden;
      }
    }

    .origen {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
      padding: 4px;
      margin-bottom: 14px;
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
      }
      button.activo {
        background: ${({ theme }) => theme.bgtotal};
        color: ${({ theme }) => theme.text};
        box-shadow: 0 1px 2px rgba(16, 24, 40, 0.12);
      }
      button:focus-visible {
        outline: 2px solid ${v.colorBotones};
      }
    }

    .acciones-formulario {
      display: flex;
      gap: 10px;
      margin-top: 24px;
      > button:last-child {
        flex: 1;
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
