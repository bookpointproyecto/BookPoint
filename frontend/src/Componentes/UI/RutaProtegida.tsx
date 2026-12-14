import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../Contexto/AuthContext";

function RutaProtegida() {
  const contexto = useAuth();

  const { token } = contexto;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default RutaProtegida;
