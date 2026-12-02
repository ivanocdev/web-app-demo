// Display helpers shared by tables and cards so every screen shows the
// same date format and the same wording for each status.

const ESTADOS = {
  incompleto: "Incompleto",
  en_progreso: "En progreso",
  completado: "Completado",
  devolucion: "Devolución",
  activo: "Activo",
  inactivo: "Inactivo",
};

/** CSS-friendly key for a status ("Devolucion" -> "devolucion"). */
export function claveEstado(estado) {
  return String(estado ?? "").trim().toLowerCase();
}

/** Human label for a status ("en_progreso" -> "En progreso"). */
export function etiquetaEstado(estado, porDefecto = "-") {
  const clave = claveEstado(estado);
  if (!clave) return porDefecto;
  return ESTADOS[clave] ?? clave.charAt(0).toUpperCase() + clave.slice(1).replace(/_/g, " ");
}

/**
 * "2026-12-02", "2026-12-02T10:00:00Z" or a Date -> "02 dic 2026".
 * Plain dates are read as local dates so they never shift a day back.
 */
export function formatearFecha(valor) {
  if (!valor) return "-";
  let fecha;
  if (typeof valor === "string" && /^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    const [a, m, d] = valor.split("-").map(Number);
    fecha = new Date(a, m - 1, d);
  } else {
    fecha = new Date(valor);
  }
  if (Number.isNaN(fecha.getTime())) return "-";
  return fecha
    .toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" })
    .replace(/\./g, "");
}
