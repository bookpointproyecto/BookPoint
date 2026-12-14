import { type UsuarioSeguimientoDTOPaginado } from "../Datos/Tipos";

export async function recuperarUsuariosSeguimiento(
  nombreUsuario: string,
  parametros: URLSearchParams,
  token: string | null | undefined,
  signal: AbortSignal,
): Promise<UsuarioSeguimientoDTOPaginado> {
  const respuesta = await fetch(
    `/api/follows/${encodeURIComponent(nombreUsuario)}?${parametros.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },
      signal,
    },
  );

  if (!respuesta.ok) {
    throw new Error("Error al recuperar los usuarios");
  }

  const datos: UsuarioSeguimientoDTOPaginado = await respuesta.json();

  return datos;
}
