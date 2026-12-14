import { type ActividadDTOPaginado } from "../Datos/Tipos";

export async function recuperarActividades(
  parametros: URLSearchParams,
  token: string,
): Promise<ActividadDTOPaginado> {
  const respuesta = await fetch(`/api/actividad?${parametros.toString()}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error("Error al recibir las actividades");
  }

  const datos: ActividadDTOPaginado = await respuesta.json();

  return datos;
}
