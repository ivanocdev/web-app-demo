/**
 * Demo data for Rackly.
 *
 * Everything here is fictional: brands, products, people and orders were
 * made up to show how the warehouse flow works end to end. Dates are
 * generated relative to "today" so expiry alerts and charts always look
 * current, no matter when someone opens the demo.
 */

// Small deterministic PRNG so the demo looks the same on every load.
function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20261202)
const pick = (list) => list[Math.floor(rand() * list.length)]
const between = (min, max) => Math.floor(min + rand() * (max - min + 1))

const DAY = 24 * 60 * 60 * 1000
const today = new Date()
const isoDate = (offsetDays) => new Date(today.getTime() + offsetDays * DAY).toISOString().split('T')[0]
const isoDateTime = (offsetDays, hour = 10) => {
  const d = new Date(today.getTime() + offsetDays * DAY)
  d.setHours(hour, between(0, 59), 0, 0)
  return d.toISOString()
}

// --- Users & roles ------------------------------------------------------------

export const DEMO_PASSWORD = 'demo1234'

export const DEMO_ACCOUNTS = [
  { email: 'admin@rackly.demo', role: 'Administrador' },
  { email: 'encargado@rackly.demo', role: 'Encargado de almacén' },
]

const roles = [
  { id: 1, nombre: 'Administrador' },
  { id: 2, nombre: 'Surtidor' },
  { id: 3, nombre: 'Encargado de almacén' },
  { id: 4, nombre: 'Montacarguista' },
  { id: 5, nombre: 'Ayudante' },
]

const people = [
  { nombres: 'Daniela Ruiz', correo: 'admin@rackly.demo', id_rol: 1 },
  { nombres: 'Jorge Salinas', correo: 'encargado@rackly.demo', id_rol: 3 },
  { nombres: 'Martín Ochoa', correo: 'martin.ochoa@rackly.demo', id_rol: 2 },
  { nombres: 'Lucía Fernández', correo: 'lucia.fernandez@rackly.demo', id_rol: 2 },
  { nombres: 'Raúl Pineda', correo: 'raul.pineda@rackly.demo', id_rol: 4 },
  { nombres: 'Sofía Herrera', correo: 'sofia.herrera@rackly.demo', id_rol: 5 },
  { nombres: 'Iván Castillo', correo: 'ivan.castillo@rackly.demo', id_rol: 5 },
]

const auth_users = people.map((p, i) => ({
  id: `00000000-0000-4000-a000-00000000000${i + 1}`,
  email: p.correo,
  password: DEMO_PASSWORD,
  user_metadata: { display_name: p.nombres },
}))

const usuarios = people.map((p, i) => ({
  id: i + 1,
  ...p,
  id_auth: auth_users[i].id,
  telefono: `777 ${between(100, 999)} ${between(1000, 9999)}`,
  direccion: pick(['Av. Morelos 120', 'Calle Hidalgo 45', 'Blvd. Juárez 310', 'Priv. Los Pinos 8']),
  estado: 'ACTIVO',
  fecharegistro: isoDate(-between(60, 400)),
}))

// --- Brands & catalog ---------------------------------------------------------

const marcas = [
  { id: 1, nombre: 'ALVENTA', logo: '-', color: '#2563eb' },
  { id: 2, nombre: 'FRUTALIA', logo: '-', color: '#f97316' },
  { id: 3, nombre: 'HUERTA SOL', logo: '-', color: '#16a34a' },
  { id: 4, nombre: 'NUTRIMAR', logo: '-', color: '#0891b2' },
]

const catalog = {
  1: ['Galleta María 170 g', 'Galleta de avena 250 g', 'Botana de maíz 60 g', 'Cacahuate japonés 100 g', 'Palomitas naturales 80 g', 'Mix de semillas 120 g', 'Barra de granola 40 g', 'Pan tostado integral 210 g', 'Totopos horneados 200 g', 'Galleta sándwich chocolate 120 g'],
  2: ['Néctar de mango 1 L', 'Néctar de durazno 1 L', 'Jugo de naranja 1 L', 'Jugo de manzana 500 ml', 'Bebida de guayaba 335 ml', 'Néctar de pera 1 L', 'Agua de coco 500 ml', 'Jugo verde 450 ml', 'Bebida de uva 250 ml', 'Néctar de piña 1 L'],
  3: ['Chiles jalapeños 220 g', 'Frijoles refritos 430 g', 'Elote dorado 400 g', 'Chipotles adobados 210 g', 'Salsa verde 453 g', 'Ensalada de verduras 400 g', 'Rajas en escabeche 380 g', 'Puré de tomate 210 g', 'Champiñones rebanados 186 g', 'Frijoles enteros 560 g'],
  4: ['Atún en agua 140 g', 'Atún en aceite 140 g', 'Sardinas en tomate 425 g', 'Ensalada de atún 135 g', 'Mejillones en escabeche 120 g', 'Salmón en trozos 170 g'],
}

const racks = []
let rackId = 1
for (const marca of marcas) {
  // Juices use the low racks (A-C); everything else goes to D-F.
  const niveles = marca.nombre === 'FRUTALIA' ? ['A', 'B', 'C'] : ['D', 'E', 'F']
  for (const nivel of niveles) {
    for (let posicion = 1; posicion <= 4; posicion++) {
      for (const lado of ['1', '2']) {
        racks.push({
          id: rackId,
          marca_id: marca.id,
          nivel,
          posicion: String(posicion),
          lado,
          codigo_rack: `${marca.nombre.slice(0, 3)}-${nivel}${posicion}-${lado}`,
          ocupado: false,
        })
        rackId++
      }
    }
  }
}

const productos = []
const cajas = []
const piso = []
const suelto = []
let productoId = 1
let lotId = 1

for (const marca of marcas) {
  const freeRacks = racks.filter((r) => r.marca_id === marca.id)
  catalog[marca.id].forEach((nombre, idx) => {
    const id = productoId++
    const codigo = marca.id * 10000 + (idx + 1) * 7 + 100
    const product = { id, codigo, nombre, marca_id: marca.id, cajas: 0, cantidad: 0, rack_id: null }
    productos.push(product)

    // Boxes stored in racks (older stock first, a couple close to expiring)
    const boxes = between(0, 2)
    for (let b = 0; b < boxes && freeRacks.length; b++) {
      const rack = freeRacks.shift()
      rack.ocupado = true
      product.rack_id = product.rack_id ?? rack.id
      cajas.push({
        id: lotId++,
        producto_id: id,
        rack_id: rack.id,
        cantidad: between(24, 96),
        fecha_caducidad: isoDate(between(idx % 4 === 0 ? 5 : 30, 240)),
        fecha_entrada: isoDate(-between(5, 50)),
        codigo_barras: `75${codigo}${String(lotId).padStart(4, '0')}`,
      })
    }

    if (rand() > 0.3) {
      piso.push({
        id: lotId++,
        producto_id: id,
        cantidad: between(6, 30),
        fecha_caducidad: isoDate(between(idx % 3 === 0 ? 3 : 20, 120)),
        fecha_entrada: isoDate(-between(1, 20)),
        codigo_barras: `75${codigo}P${lotId}`,
      })
    }

    if (rand() > 0.5) {
      suelto.push({
        id: lotId++,
        producto_id: id,
        cantidad: between(2, 18),
        fecha_caducidad: isoDate(between(10, 150)),
        fecha_entrada: isoDate(-between(1, 30)),
        codigo_barras: `75${codigo}S${lotId}`,
      })
    }
  })
}

// Keep the product totals in sync with the lots, like the database trigger does.
for (const p of productos) {
  const lots = [...cajas, ...piso, ...suelto].filter((l) => l.producto_id === p.id)
  p.cantidad = lots.reduce((sum, l) => sum + l.cantidad, 0)
  p.cajas = lots.filter((l) => l.cantidad > 0).length
}

// --- Orders -------------------------------------------------------------------

const surtidores = usuarios.filter((u) => u.id_rol === 2)
const ayudantes = usuarios.filter((u) => u.id_rol === 5)
const ventas = []
const detalle_ventas = []
const ayudantes_venta = []
let detalleId = 1

for (let i = 0; i < 26; i++) {
  const marca = marcas[i % marcas.length]
  const daysAgo = Math.floor((i / 26) * 75)
  const brandProducts = productos.filter((p) => p.marca_id === marca.id)
  const lines = between(2, 5)
  const chosen = [...brandProducts].sort(() => rand() - 0.5).slice(0, lines)
  const isOld = daysAgo > 7
  const estado = i === 4 ? 'Devolucion' : isOld ? 'completado' : pick(['incompleto', 'en_progreso', 'incompleto'])
  const responsable = pick(surtidores)
  const venta = {
    id: i + 1,
    codigo: `PED-${String(2400 + i).padStart(5, '0')}`,
    marca_id: marca.id,
    cantidad_productos: chosen.length,
    cantidad_total: 0,
    fecha: isoDateTime(-daysAgo, between(8, 17)),
    factura_url: null,
    estado,
    usuario: responsable.id_auth,
  }
  chosen.forEach((p) => {
    const cantidad = between(4, 24)
    venta.cantidad_total += cantidad
    const completed = estado === 'completado'
    detalle_ventas.push({
      id: detalleId++,
      venta_id: venta.id,
      producto_id: p.id,
      cantidad,
      fecha_caducidad: null,
      ubicacion: 'Almacen',
      estado: completed ? 'completado' : 'incompleto',
      escaneado: completed ? cantidad : 0,
    })
  })
  ventas.push(venta)
  if (rand() > 0.4) {
    ayudantes_venta.push({ id: ayudantes_venta.length + 1, venta_id: venta.id, usuario_id: pick(ayudantes).id_auth, fecha_asignacion: venta.fecha })
  }
}

export const seed = {
  auth_users,
  roles,
  usuarios,
  marcas,
  productos,
  racks,
  cajas,
  piso,
  suelto,
  ventas,
  detalle_ventas,
  ayudantes_venta,
  categorias: [],
  imagenes: [],
}

/** Foreign keys that don't follow the `<tabla>_id` naming convention. */
export const relations = {
  'ventas.usuarios': { table: 'usuarios', column: 'usuario', references: 'id_auth' },
  'ayudantes_venta.usuarios': { table: 'usuarios', column: 'usuario_id', references: 'id_auth' },
}
