/**
 * Demo versions of the database functions the app calls through `supabase.rpc`.
 *
 * In production these run as PL/pgSQL inside a transaction (supabase/sql/surtir_pedido.sql).
 * Here they reuse the same rules from `domain/fulfillment.js` against the demo store.
 */

import { planLine, orderStatus } from '../domain/fulfillment'

function fulfillLine(store, lineId) {
  const line = store.rows('detalle_ventas').find((d) => d.id === Number(lineId))
  if (!line) throw new Error(`detalle_venta ${lineId} no existe`)
  const product = store.rows('productos').find((p) => p.id === line.producto_id) || {}

  const base = {
    detalle_venta_id: line.id,
    producto_id: line.producto_id,
    producto_codigo: product.codigo,
    producto_nombre: product.nombre,
    cantidad_requerida: line.cantidad,
  }

  if (line.estado === 'completado') {
    return {
      ...base,
      cantidad_surtida_ahora: 0,
      cantidad_total_cubierta: line.escaneado || 0,
      cantidad_faltante: 0,
      estado_detalle: line.estado,
      movimientos: [],
      ya_estaba_completo: true,
    }
  }

  const stock = {
    piso: store.rows('piso').filter((l) => l.producto_id === line.producto_id),
    suelto: store.rows('suelto').filter((l) => l.producto_id === line.producto_id),
    cajas: store.rows('cajas').filter((l) => l.producto_id === line.producto_id),
  }
  const racksById = Object.fromEntries(store.rows('racks').map((r) => [r.id, r]))
  const plan = planLine(line, stock, racksById)

  // Apply the plan
  for (const t of plan.takes) {
    const lot = store.rows(t.source).find((l) => l.id === t.id)
    if (lot) lot.cantidad = t.left
  }
  for (const rackId of plan.releasedRacks) {
    const rack = racksById[rackId]
    if (rack) rack.ocupado = false
  }
  if (plan.taken > 0 || plan.emptied > 0) {
    product.cantidad = Math.max(0, (product.cantidad || 0) - plan.taken)
    product.cajas = Math.max(0, (product.cajas || 0) - plan.emptied)
  }
  line.escaneado = plan.covered
  line.estado = plan.status
  recalcOrder(store, line.venta_id)
  store.persist()

  return {
    ...base,
    cantidad_surtida_ahora: plan.taken,
    cantidad_total_cubierta: plan.covered,
    cantidad_faltante: plan.missing,
    estado_detalle: plan.status,
    desglose_origen: plan.breakdown,
    movimientos: plan.movements,
    ya_estaba_completo: false,
  }
}

function recalcOrder(store, orderId) {
  const order = store.rows('ventas').find((v) => v.id === orderId)
  if (!order) return null
  const lines = store.rows('detalle_ventas').filter((d) => d.venta_id === orderId)
  order.estado = orderStatus(order.estado, lines)
  return order.estado
}

function fulfillOrder(store, orderId) {
  const order = store.rows('ventas').find((v) => v.id === Number(orderId))
  if (!order) throw new Error(`venta ${orderId} no existe`)
  if (order.estado === 'Devolucion') throw new Error('No se puede surtir una venta marcada como Devolucion')

  const pending = store
    .rows('detalle_ventas')
    .filter((d) => d.venta_id === order.id && d.estado !== 'completado')
    .sort((a, b) => a.id - b.id)

  const results = pending.map((d) => fulfillLine(store, d.id))
  const completed = results.filter((r) => r.estado_detalle === 'completado').length
  const products = Object.fromEntries(store.rows('productos').map((p) => [p.id, p]))

  return {
    venta_id: order.id,
    estado_venta: order.estado,
    total_detalles_procesados: results.length,
    completados: completed,
    incompletos: results.length - completed,
    detalle: results,
    faltantes: store
      .rows('detalle_ventas')
      .filter((d) => d.venta_id === order.id && d.estado !== 'completado')
      .map((d) => ({
        detalle_venta_id: d.id,
        producto_id: d.producto_id,
        codigo: products[d.producto_id]?.codigo,
        nombre: products[d.producto_id]?.nombre,
        cantidad_requerida: d.cantidad,
        cantidad_cubierta: d.escaneado || 0,
        cantidad_faltante: d.cantidad - (d.escaneado || 0),
      })),
  }
}

export const rpc = {
  fn_surtir_detalle_venta: ({ p_detalle_id }, store) => fulfillLine(store, p_detalle_id),
  fn_surtir_venta: ({ p_venta_id }, store) => fulfillOrder(store, p_venta_id),
  fn_recalcular_estado_venta: ({ p_venta_id }, store) => recalcOrder(store, p_venta_id),
}
