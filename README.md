<p align="center">
  <img src="public/favicon.svg" width="72" alt="Rackly" />
</p>

<h1 align="center">Rackly</h1>

<p align="center">
  Sistema web para controlar el inventario de un almacén de distribución: lotes, racks, caducidades y surtido de pedidos.
</p>

<p align="center">
  <img alt="CI" src="https://github.com/ivanocdev/web-app-demo/actions/workflows/ci.yml/badge.svg" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646cff" />
  <img alt="Tests" src="https://img.shields.io/badge/tests-vitest-6e9f18" />
</p>

![Dashboard](docs/dashboard.png)

## ¿Qué problema resuelve?

En un almacén que recibe producto de varias marcas, el inventario no está en un solo lugar: hay **cajas cerradas en racks**, **producto suelto** y **producto en piso** listo para salir. Antes de Rackly, saber cuánto había de cada producto, qué se iba a caducar y desde dónde surtir un pedido se hacía a mano.

Rackly junta todo en un solo panel:

- **Inventario por lote**: cada entrada guarda cantidad, fecha de caducidad y ubicación (rack, suelto o piso).
- **Mapa de racks** por marca, nivel, posición y lado, con ocupación en tiempo real.
- **Alertas de caducidad** para mover primero lo que vence antes.
- **Pedidos**: se cargan desde PDF de factura o Excel, se asignan a un surtidor y sus ayudantes, y se surten con un clic.
- **Surtido automático**: toma el producto en orden piso → suelto → cajas, siempre del lote que caduca primero (FEFO), y libera el rack cuando se vacía.
- **Roles**: administrador, encargado de almacén, surtidor, montacarguista y ayudante, cada uno con lo que necesita ver.
- **Reportes**: exportación a Excel y orden de surtido en PDF.

Funciona junto con la [app móvil](https://github.com/ivanocdev/mobile-app-demo), que usan los montacarguistas y surtidores para escanear códigos en piso.

## Demo

> La demo usa **datos ficticios** y corre completa en el navegador: no necesitas cuenta ni servidor. Lo que crees o edites se guarda solo en tu navegador.

En la pantalla de inicio de sesión hay botones de acceso rápido. También puedes entrar con:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `admin@rackly.demo` | `demo1234` |
| Encargado de almacén | `encargado@rackly.demo` | `demo1234` |

Prueba esto: abre **Ventas**, entra a un pedido incompleto y pulsa **Surtir**. Verás de qué lotes salió el producto, y en **Racks** el espacio liberado.

| Almacén | Surtido de pedido |
| --- | --- |
| ![Almacén](docs/almacen.png) | ![Surtido](docs/surtido.png) |

## Stack

| Capa | Tecnología | Por qué |
| --- | --- | --- |
| UI | React 19 + Vite | Arranque rápido en desarrollo y build optimizado. |
| Estilos | styled-components | Temas claro/oscuro con variables compartidas. |
| Estado del servidor | TanStack Query | Caché, reintentos e invalidación cuando cambian los datos. |
| Estado de UI | Zustand | Stores pequeños por módulo, sin boilerplate. |
| Tablas | TanStack Table | Orden, filtros y paginación en el cliente. |
| Backend | Supabase (Postgres + Auth + Storage + Realtime) | Auth y tiempo real listos; la lógica crítica vive en funciones SQL. |
| Documentos | pdfjs-dist, @react-pdf/renderer, SheetJS | Lectura de facturas PDF, generación de órdenes y Excel. |
| Calidad | Vitest, ESLint, GitHub Actions | Cada push corre lint, tests y build. |

## Arquitectura

```
src/
├── api/            # Acceso a datos (una función por operación) y cliente
├── components/     # Diseño atómico: atomos → moleculas → organismos → templates
├── config/         # Constantes de negocio (marcas, etc.)
├── context/        # Sesión del usuario
├── demo/           # Base de datos en memoria + datos ficticios para la demo
├── domain/         # Reglas de negocio puras y probadas (surtido FEFO)
├── hooks/          # Lectura de Excel/PDF, rutas protegidas
├── pages/          # Una página por ruta
├── store/          # Stores de Zustand por módulo
└── utils/          # Parsers de facturas, generación de PDF
supabase/sql/       # Funciones y scripts de la base de datos real
```

**Decisiones importantes**

- **El surtido es transaccional.** En producción corre como función PL/pgSQL (`supabase/sql/surtir_pedido.sql`) con `FOR UPDATE`, para que dos surtidores no tomen el mismo lote al mismo tiempo. La misma regla está en `src/domain/fulfillment.js` como función pura, lo que permite probarla con tests unitarios.
- **Modo demo sin backend.** `src/api/client.js` usa Supabase si hay credenciales, y si no, una base en memoria compatible con la API de `supabase-js` (filtros, relaciones, auth, storage y realtime). Las pantallas no saben cuál de los dos están usando, así que la demo ejecuta el mismo código que producción.
- **Tiempo real.** Los cambios en productos, cajas, racks y pedidos invalidan solo las consultas afectadas, así varias personas ven el mismo inventario sin recargar.

## Correr el proyecto

Requisitos: Node 22.

```bash
npm install
npm run dev        # http://localhost:5173 en modo demo
npm test           # tests unitarios
npm run lint
npm run build
```

Para conectarlo a tu propio Supabase, copia `.env.example` a `.env` y llena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.

## Deploy

Ya incluye configuración para **Vercel** (`vercel.json`) y **Netlify** (`netlify.toml`): rutas de SPA, headers de seguridad y caché de assets. Solo importa el repo y despliega; no necesita variables de entorno para la demo.

## Autor

**Angel Iván Ortega Chavarría** · [ivx](https://github.com/ivanocdev)

Desarrollé el sistema completo: análisis con el cliente, modelo de datos, frontend web, funciones SQL y la app móvil que lo acompaña.
