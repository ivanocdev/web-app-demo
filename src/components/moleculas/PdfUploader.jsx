import { useRef } from "react";
import { SelectorArchivo } from "./SelectorArchivo";


export const PdfUploader = ({ onFileSelect, pdfPreview, isProcessing }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="pdf-upload-section">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf"
        style={{ display: "none" }}
      />

      <SelectorArchivo
        onClick={() => fileInputRef.current.click()}
        procesando={isProcessing}
        titulo={pdfPreview ? "Cambiar factura (PDF)" : "Seleccionar factura (PDF)"}
        ayuda="Los productos y cantidades se leen de la factura automáticamente."
      />

      {pdfPreview && (
        <div
          className="pdf-preview"
          style={{ marginTop: "12px", borderRadius: "10px", overflow: "hidden" }}
        >
          <iframe
            src={pdfPreview}
            width="100%"
            height="300px"
            title="Vista previa de factura"
          />
        </div>
      )}
    </div>
  );
};
