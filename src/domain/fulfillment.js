/**
 * Order fulfillment ("surtido") rules.
 *
 * Stock for a product can live in three places, and we always pull from them
 * in this order:
 *
 *   1. piso   - loose units already on the floor, ready to ship
 *   2. suelto - opened boxes / partial units
 *   3. cajas  - full boxes stored in racks
 *
 * Inside each place we take the lot that expires first (FEFO), so older
 * product leaves the warehouse before newer product. When a rack box reaches
 * zero, the rack is released so it can be reused.
 *
 * This module is pure: it receives the current state and returns the changes
 * to apply. The same rules run in the database (see supabase/sql) and here,
 * which keeps them easy to unit test.
 */

export const SOURCES = ['piso', 'suelto', 'cajas']

const byExpiryThenId = (a, b) => {
  const da = a.fecha_caducidad ? new Date(a.fecha_caducidad).getTime() : Infinity
  const db = b.fecha_caducidad ? new Date(b.fecha_caducidad).getTime() : Infinity
  return da - db || a.id - b.id
}

export function lineStatus(covered, required) {
  if (covered >= required) return 'completado'
  if (covered > 0) return 'en_progreso'
  return 'incompleto'
}

/**
 * Overall order status from its lines. Returns are final and never change.
 */
export function orderStatus(currentStatus, lines) {
  if (currentStatus === 'Devolucion') return currentStatus
  if (!lines.length) return currentStatus || 'incompleto'
  const done = lines.filter((l) => l.estado === 'completado').length
  const touched = lines.filter((l) => l.estado === 'completado' || l.estado === 'en_progreso').length
  if (done === lines.length) return 'completado'
  if (touched > 0) return 'en_progreso'
  return 'incompleto'
}

/**
 * Plans how to cover one order line.
 *
 * @param {object} line   detalle_ventas row ({ cantidad, escaneado, estado })
 * @param {object} stock  { piso: [], suelto: [], cajas: [] } lots for the product
 * @param {object} racksById  lookup to report rack codes in the movements
 * @returns {{ takes, movements, taken, emptied, releasedRacks, status, breakdown }}
 */
export function planLine(line, stock, racksById = {}) {
  const already = Number(line.escaneado) || 0
  let remaining = Math.max(0, Number(line.cantidad) - already)
  const takes = [] // { source, id, take, left }
  const movements = []
  const breakdown = { piso: 0, suelto: 0, cajas: 0 }
  const emptiedRacks = new Set()
  let emptied = 0

  for (const source of SOURCES) {
    if (remaining <= 0) break
    const lots = (stock[source] || []).filter((l) => l.cantidad > 0).sort(byExpiryThenId)
    for (const lot of lots) {
      if (remaining <= 0) break
      const take = Math.min(lot.cantidad, remaining)
      const left = lot.cantidad - take
      remaining -= take
      breakdown[source] += take
      takes.push({ source, id: lot.id, take, left })
      movements.push({
        origen: source,
        cantidad: take,
        codigo_barras: lot.codigo_barras ?? null,
        rack: source === 'cajas' ? racksById[lot.rack_id]?.codigo_rack ?? null : null,
      })
      if (left === 0) {
        emptied++
        if (source === 'cajas' && lot.rack_id) emptiedRacks.add(lot.rack_id)
      }
    }
  }

  // A rack is only free if none of its other boxes still has product.
  const remainingBoxes = (stock.cajas || []).map((c) => {
    const t = takes.find((x) => x.source === 'cajas' && x.id === c.id)
    return { ...c, cantidad: t ? t.left : c.cantidad }
  })
  const releasedRacks = [...emptiedRacks].filter(
    (rackId) => !remainingBoxes.some((c) => c.rack_id === rackId && c.cantidad > 0),
  )

  const taken = breakdown.piso + breakdown.suelto + breakdown.cajas
  return {
    takes,
    movements,
    taken,
    emptied,
    releasedRacks,
    breakdown,
    covered: already + taken,
    missing: Math.max(0, Number(line.cantidad) - (already + taken)),
    status: lineStatus(already + taken, Number(line.cantidad)),
  }
}
