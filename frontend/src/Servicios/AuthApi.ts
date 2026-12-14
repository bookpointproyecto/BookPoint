import type { ErrorRespuestaDTO } from "../Datos/Tipos";

type RespuestaLogin = {
  token: string;
};

export async function login(
  nombreUsuario: string,
  password: string,
): Promise<string> {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify({ nombreUsuario, password }),
  });
  if (!response.ok) {
    const error: ErrorRespuestaDTO = await response.json();
    throw error;
  }
  const data: RespuestaLogin = await response.json();
  return data.token;
}

export async function register(
  nombreUsuario: string,
  password: string,
): Promise<void> {
  const response = await fetch("/api/auth/registro", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombreUsuario, nombre: nombreUsuario, password }),
  });

  if (!response.ok) {
    const errores: ErrorRespuestaDTO = await response.json();
    throw errores;
  }
}
