import { useRef } from "react";
import { SelectorArchivo } from "./SelectorArchivo";


export const ExcelUploader = ({ onFileSelect, excelPreview, isProcessing }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="excel-upload-section">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx,.xls"
        style={{ display: "none" }}
      />

      <SelectorArchivo
        onClick={() => fileInputRef.current.click()}
        procesando={isProcessing}
        titulo={excelPreview ? "Cambiar archivo de Excel" : "Seleccionar archivo de Excel"}
        ayuda="Archivo .xlsx o .xls con el formato de pedido."
      />

      {excelPreview && (
        <div
          className="excel-preview"
          style={{
            marginTop: "15px",
            padding: "15px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #dee2e6",
          }}
        >
          <h4 style={{ marginBottom: "10px", color: "#495057" }}>
            Vista previa del Excel
          </h4>
          <div style={{ marginBottom: "10px" }}>
            <strong>Marca:</strong> {excelPreview.marca}
          </div>
          <div style={{ marginBottom: "10px" }}>
            <strong>Total de productos:</strong> {excelPreview.totalProductos}
          </div>
          {excelPreview.productos.length > 0 && (
            <div>
              <strong>Primeros productos:</strong>
              <ul style={{ marginTop: "5px", paddingLeft: "20px" }}>
                {excelPreview.productos.map((producto, index) => (
                  <li key={index}>
                    {producto.codigo} - Cantidad: {producto.cantidad}
                  </li>
                ))}
              </ul>
              {excelPreview.totalProductos > 5 && (
                <p style={{ fontStyle: "italic", color: "#6c757d" }}>
                  ... y {excelPreview.totalProductos - 5} productos más
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
