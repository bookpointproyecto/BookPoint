import { useAuth } from "../../Contexto/AuthContext";
import InicioFeed from "../Inicio/InicioFeed";
import Inicio from "../Inicio/Inicio";

function PaginaPrincipal() {
  const contexto = useAuth();

  if (contexto?.token) {
    return <InicioFeed />;
  }

  return <Inicio />;
}

export default PaginaPrincipal;
