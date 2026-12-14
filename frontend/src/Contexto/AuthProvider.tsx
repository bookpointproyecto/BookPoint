import { useState, useEffect, type ReactNode } from "react";
import * as AuthApi from "../Servicios/AuthApi";
import * as PerfilAPI from "../Servicios/PerfilApi";
import { AuthContext, type AuthContextType } from "./AuthContext";
import {
  type UsuarioInfoDTO,
  type DatosActualizarPerfil,
} from "../Datos/Tipos";

type Usuario = {
  nombreUsuario: string;
};

type AuthProviderProps = {
  children: ReactNode;
};

function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    const usuarioGuardado = localStorage.getItem("usuario");
    return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    const tokenGuardado = localStorage.getItem("token");
    return tokenGuardado ? tokenGuardado : null;
  });

  const [datosPerfil, setDatosPerfil] = useState<UsuarioInfoDTO | null>(() => {
    const datosGuardados = localStorage.getItem("datosPerfil");
    return datosGuardados ? JSON.parse(datosGuardados) : null;
  });

  const actualizarPerfil = async (info: DatosActualizarPerfil | null) => {
    if (!token || !info) return;

    const datos: UsuarioInfoDTO = await PerfilAPI.actualizarPerfil(info, token);

    setDatosPerfil(datos);
    localStorage.setItem("datosPerfil", JSON.stringify(datos));
  };

  const login = async (username: string, password: string) => {
    const tokenRecibido = await AuthApi.login(username, password);
    localStorage.setItem("token", tokenRecibido);
    localStorage.setItem(
      "usuario",
      JSON.stringify({ nombreUsuario: username }),
    );

    setToken(tokenRecibido);
    setUsuario({ nombreUsuario: username });
  };

  const register = async (username: string, password: string) => {
    await AuthApi.register(username, password);

    await login(username, password);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    localStorage.removeItem("datosPerfil");
    setToken(null);
    setUsuario(null);
    setDatosPerfil(null);
  };

  useEffect(() => {
    const cargarDatos = async () => {
      if (!token) {
        setDatosPerfil(null);
        return;
      }
      try {
        const datos = await PerfilAPI.recuperarDatosPerfil(token);
        localStorage.setItem("datosPerfil", JSON.stringify(datos));
        setDatosPerfil(datos);
      } catch (error) {
        console.error("Error al obtener la imagen de perfil:", error);
      }
    };

    cargarDatos();
  }, [token]);

  return (
    <AuthContext
      value={{
        usuario,
        token,
        login,
        register,
        logout,
        datosPerfil,
        actualizarPerfil,
      }}
    >
      {children}
    </AuthContext>
  );
}

export { AuthProvider, type AuthContextType, type Usuario };
