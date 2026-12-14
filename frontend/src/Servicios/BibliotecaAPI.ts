import {
  type DetalleLibroDTOPaginado as DetalleLibroDTOPaginado,
  type DetalleLibroDTO as DetalleLibroDTO,
} from "../Datos/Tipos";

export async function recuperarLibrosBiblioteca(
  parametros: URLSearchParams,
  token: string | null | undefined,
  signal: AbortSignal,
): Promise<DetalleLibroDTOPaginado> {
  const respuesta = await fetch(
    `/api/biblioteca/libros?${parametros.toString()}`,
    {
      method: "GET",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },
      signal,
    },
  );

  if (!respuesta.ok) {
    throw new Error("Error al recuperar los libros");
  }

  const datos: DetalleLibroDTOPaginado = await respuesta.json();

  return datos;
}

export async function guardarEstadoLibro(
  libro: DetalleLibroDTO,
  token: string,
): Promise<void> {
  const respuesta = await fetch("/api/biblioteca", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(libro),
  });

  if (!respuesta.ok) {
    throw new Error("Error al cambiar el estado");
  }
}

export async function eliminarEstadoLibro(
  idObra: string,
  token: string,
): Promise<void> {
  const respuesta = await fetch(`/api/biblioteca/${idObra}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error("Error al eliminar el estado del libro");
  }
}
