import { Routes, Route } from "react-router-dom";
import {
  Almacen,
  Ventas,
  Dashboard,
  Racks,
  Login,
  ProtectedRoute,
  Spinner,
  UserAuth,
  useUsuariosStore,
  ProductosVenta,
  CajasProducto,
  Usuarios,
} from "../index";
import { useQuery } from "@tanstack/react-query";
export function MyRoutes() {
  const { user, loadingSession } = UserAuth();
  const { dataUsuarios, mostrarusuarios } = useUsuariosStore();
  const esEncargado = dataUsuarios?.id_rol === 3;

  const { isLoading, error } = useQuery({
    queryKey: ["usuario-actual", user?.id],
    enabled: Boolean(user),
    queryFn: mostrarusuarios,
    refetchOnWindowFocus: false,
  });

  if (loadingSession) {
    return <Spinner />;
  }

  if (isLoading) {
    return <Spinner />;
  }
  if (error) {
    return <span>error..</span>;
  }
  return (
    <Routes>
      <Route element={<ProtectedRoute user={user} redirectTo="/login" />}>
        <Route path="/" element={<Dashboard />} />
        {!esEncargado && <Route path="/usuarios" element={<Usuarios />} />}
        <Route path="/almacen" element={<Almacen />} />
        <Route path="/almacen/:productoId/cajas" element={<CajasProducto />} />
        <Route path="/racks" element={<Racks />} />
        <Route path="/ventas" element={<Ventas />} />
        <Route path="/ventas/:ventaId/productos" element={<ProductosVenta />} />
        <Route path="*" element={<Dashboard />} />
      </Route>
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
