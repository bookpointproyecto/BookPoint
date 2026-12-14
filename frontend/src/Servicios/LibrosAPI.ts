import { type LibroResumenDTO, type DetalleLibroDTO } from "../Datos/Tipos";

export const buscarLibrosLista = async (
  idLista: number | undefined,
  parametros: URLSearchParams,
  token: string | null | undefined,
  signal: AbortSignal,
): Promise<LibroResumenDTO[]> => {
  const respuesta = await fetch(
    `/api/libros/busqueda/${idLista}?${parametros.toString()}`,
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
    throw new Error("No se pudieron encontrar los libros");
  }

  const datos: LibroResumenDTO[] = await respuesta.json();

  return datos;
};

export const recuperarSugerenciasLibros = async (
  parametros: URLSearchParams,
  signal: AbortSignal,
): Promise<LibroResumenDTO[]> => {
  const respuesta = await fetch(
    `/api/libros/sugerencias?${parametros.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal,
    },
  );

  if (!respuesta.ok) {
    throw new Error("Error al buscar libros");
  }

  const datos: LibroResumenDTO[] = await respuesta.json();

  return datos;
};

export const recuperarDetalleLibro = async (
  id: string,
  tarjeta: LibroResumenDTO | null,
  token: string | null | undefined,
  signal: AbortSignal,
): Promise<DetalleLibroDTO> => {
  const respuesta = await fetch(`/api/libros/detalles/${id}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
    ...(tarjeta !== null && {
      body: JSON.stringify(tarjeta),
    }),
    signal,
  });

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los datos adicionales.");
  }

  const datos: DetalleLibroDTO = await respuesta.json();

  return datos;
};
