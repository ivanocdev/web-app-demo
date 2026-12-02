/**
 * Brand name (as printed on supplier invoices) -> marcas.id.
 *
 * Used when importing an invoice: the parser returns the brand as text and we
 * need the catalog id to match products. Keeping it in one place avoids the
 * three copies drifting apart when a new supplier is added.
 */
export const BRAND_IDS = Object.freeze({
  ALVENTA: 1,
  FRUTALIA: 2,
  "HUERTA SOL": 3,
  NUTRIMAR: 4,
});

export const brandIdFromName = (name) =>
  BRAND_IDS[String(name || "").trim().toUpperCase()] ?? null;
