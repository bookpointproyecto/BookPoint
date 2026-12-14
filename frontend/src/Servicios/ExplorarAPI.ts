import { type LibroResumenDTOPaginado } from "../Datos/Tipos";

export async function recuperarLibros(
  parametros: URLSearchParams,
  signal: AbortSignal,
): Promise<LibroResumenDTOPaginado> {
  const respuesta = await fetch(
    `/api/libros/explorar?${parametros.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: signal,
    },
  );

  if (!respuesta.ok) {
    throw new Error(await respuesta.text());
  }

  const datos: LibroResumenDTOPaginado = await respuesta.json();

  return datos;
}
