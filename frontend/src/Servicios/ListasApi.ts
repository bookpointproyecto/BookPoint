import {
  type LibroResumenDTO,
  type ListaCompletaDTOPaginado,
  type ListaLibrosDTOPaginado,
  type ListaResumenDTO,
  type LibroListaDTO,
  type ListaDTO,
} from "../Datos/Tipos";

export async function recuperarListas(
  parametros: URLSearchParams,
  signal: AbortSignal,
): Promise<ListaCompletaDTOPaginado> {
  const respuesta = await fetch(`/api/listas?${parametros.toString()}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!respuesta.ok) {
    throw new Error("Error al recuperar las listas del usuario");
  }

  const datos: ListaCompletaDTOPaginado = await respuesta.json();

  return datos;
}

export const recuperarLibrosLista = async (
  id: string | undefined,
  parametros: URLSearchParams,
  token: string | null | undefined,
  signal: AbortSignal,
): Promise<ListaLibrosDTOPaginado> => {
  const respuesta = await fetch(`/api/listas/${id}?${parametros.toString()}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
    signal,
  });

  if (!respuesta.ok) {
    throw new Error("Error al recuperar los libros");
  }

  const datos: ListaLibrosDTOPaginado = await respuesta.json();

  return datos;
};

export const eliminarListaApi = async (
  id: string | undefined,
  token: string | null | undefined,
): Promise<boolean> => {
  const respuesta = await fetch(`/api/listas/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      authorization: `Bearer ${token}`,
    },
  });

  return respuesta.ok;
};

export const eliminarLibroListaApi = async (
  idLista: string | number,
  idObra: string | number,
  token: string | null | undefined,
): Promise<Response> => {
  const respuesta = await fetch(`/api/listas/${idLista}/libros/${idObra}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return respuesta;
};

export const guardarLibroListaApi = async (
  datos: LibroListaDTO,
  token: string | null | undefined,
): Promise<Response> => {
  const respuesta = await fetch("/api/listas/libros", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datos),
  });

  return respuesta;
};

export const agregarLibroListaApi = async (
  idLista: number | undefined,
  libro: LibroResumenDTO,
  token: string | null | undefined,
): Promise<void> => {
  const respuesta = await fetch(`/api/listas/libro/${idLista}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(libro),
  });

  if (!respuesta.ok) {
    throw new Error("No se pudo guardar el libro");
  }
};

export async function recuperarResumenListas(
  idObra: string,
  token: string | null | undefined,
): Promise<ListaResumenDTO[]> {
  const parametros = new URLSearchParams({ idObra });

  const respuesta = await fetch(
    `/api/listas/resumen?${parametros.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!respuesta.ok) {
    throw new Error("Error al recuperar las listas");
  }

  const datos: ListaResumenDTO[] = await respuesta.json();

  return datos;
}

export const crearListaApi = async (
  nombre: string,
  descripcion: string,
  token: string | null | undefined,
): Promise<Response> => {
  const respuesta = await fetch("/api/listas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      nombre,
      descripcion,
    }),
  });

  return respuesta;
};

export const actualizarListaApi = async (
  idLista: string | undefined,
  nombre: string,
  descripcion: string,
  token: string | null | undefined,
): Promise<Response> => {
  const respuesta = await fetch(`/api/listas/${idLista}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      nombre,
      descripcion,
    }),
  });

  return respuesta;
};

export async function recuperarInformacionLista(
  idLista: number,
  token: string | null | undefined,
): Promise<ListaDTO> {
  const respuesta = await fetch(`/api/listas/${idLista}/informacion`, {
    method: "GET",
    headers: {
      accept: "application/json",
      authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error("Error al recuperar la información de la lista");
  }
  const datos: ListaDTO = await respuesta.json();
  return datos;
}
