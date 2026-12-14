import { type Usuario } from "./AuthProvider";
import {
  type UsuarioInfoDTO,
  type DatosActualizarPerfil,
} from "../Datos/Tipos";
import { createContext, useContext } from "react";

export type AuthContextType = {
  usuario: Usuario | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
  datosPerfil: UsuarioInfoDTO | null;
  actualizarPerfil: (datos: DatosActualizarPerfil | null) => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = (): AuthContextType => {
  const contexto = useContext(AuthContext);

  if (contexto === null) {
    throw new Error("");
  }

  return contexto;
};
