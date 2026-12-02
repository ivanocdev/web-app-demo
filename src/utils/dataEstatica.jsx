

import { v } from "../styles/variables";
import {
  FaArrowRightFromBracket,
  FaBoxesStacked,
  FaChartLine,
  FaFileInvoiceDollar,
  FaUsers,
  FaWarehouse,
} from "react-icons/fa6";

export const DesplegableUser = [
  {
    text: "Mi perfil",
    icono: <v.iconoUser />,
    tipo: "miperfil",
  },
  {
    text: "Configuracion",
    icono: <v.iconoSettings />,
    tipo: "configuracion",
  },
  {
    text: "Cerrar sesión",
    icono: <v.iconoCerrarSesion />,
    tipo: "cerrarsesion",
  },
];

export const LinksArray = [
  {
    label: "Dashboard",
    icon: FaChartLine,
    to: "/",
  },
  {
    label: "Almacen",
    icon: FaWarehouse,
    to: "/almacen",
  },
  {
    label: "Ventas",
    icon: FaFileInvoiceDollar,
    to: "/ventas",
  },
  {
    label: "Racks",
    icon: FaBoxesStacked,
    to: "/racks",
  },
  {
    label: "Usuarios",
    icon: FaUsers,
    to: "/usuarios",
  },
];
export const SecondarylinksArray = [
  {
    label: "Salir",
    icon: FaArrowRightFromBracket,
    to: "/salir",
  },
];

export const TemasData = [
  {
    icono: "🌞",
    descripcion: "light",
  },
  {
    icono: "🌚",
    descripcion: "dark",
  },
];

export const DataModulosConfiguracion = [
  {
    title: "Productos",
    subtitle: "registra tus productos",
    icono: "https://i.ibb.co/85zJ6yG/caja-del-paquete.png",
    link: "/configuracion/categorias",
  },
  {
    title: "Personal",
    subtitle: "ten el control de tu personal",
    icono: "https://i.ibb.co/5vgZ0fX/hombre.png",
    link: "/configurar/usuarios",
  },

  {
    title: "Tu empresa",
    subtitle: "configura tus opciones básicas",
    icono: "https://i.ibb.co/x7mHPgm/administracion-de-empresas.png",
    link: "/configurar/empresa",
  },
  {
    title: "Categoria de productos",
    subtitle: "asigna categorias a tus productos",
    icono: "https://i.ibb.co/VYbMRLZ/categoria.png",
    link: "/configuracion/categoriass",
  },
  {
    title: "Marca de productos",
    subtitle: "gestiona tus marcas",
    icono: "https://i.ibb.co/1qsbCRb/piensa-fuera-de-la-caja.png",
    link: "/configuracion/categorias",
  },
];

export const TipouserData = [
  {
    descripcion: "empleado",
    icono: "🪖",
  },
  {
    descripcion: "administrador",
    icono: "👑",
  },
];
export const TipoDocData = [
  {
    descripcion: "Dni",
    icono: "🪖",
  },
  {
    descripcion: "Libreta electoral",
    icono: "👑",
  },
  {
    descripcion: "Otros",
    icono: "👑",
  },
];
