import {
  type UsuarioInfoDTO,
  type DatosActualizarPerfil,
  type PerfilCompletoDTO,
  type UsuarioPopularDTO,
  type FiltroPeriodos,
  type UsuarioPopularDTOPaginado,
} from "../Datos/Tipos";

export async function actualizarPerfil(
  datos: DatosActualizarPerfil,
  token: string,
): Promise<UsuarioInfoDTO> {
  const formData = new FormData();

  formData.append("nombre", datos.nombre);
  formData.append("descripcion", datos.descripcion ?? "");

  if (datos.imagenPerfil instanceof File) {
    formData.append("imagenPerfil", datos.imagenPerfil);
  }

  const respuesta = await fetch("/api/perfil", {
    method: "PUT",
    headers: {
      authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!respuesta.ok) {
    throw new Error("No se pudieron guardar los datos del perfil");
  }
  const info: UsuarioInfoDTO = await respuesta.json();
  return info;
}

export async function recuperarDatosPerfil(
  token: string,
): Promise<UsuarioInfoDTO> {
  const respuesta = await fetch("/api/perfil", {
    method: "GET",
    headers: {
      Accept: "application/json",
      authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error("Error al recuperar la imagen de perfil del usuario");
  }

  const datos: UsuarioInfoDTO = await respuesta.json();
  return datos;
}

export async function recuperarPerfilNombreUsuario(
  nombreUsuario: string,
  token: string | null,
): Promise<PerfilCompletoDTO> {
  const respuesta = await fetch(
    `/api/perfil/${encodeURIComponent(nombreUsuario)}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(token && {
          authorization: `Bearer ${token}`,
        }),
      },
    },
  );

  if (!respuesta.ok) {
    throw new Error("No se pudieron recuperar los datos");
  }

  const datos: PerfilCompletoDTO = await respuesta.json();

  return datos;
}

export async function borrarCuenta(
  token: string | null | undefined,
): Promise<boolean> {
  const respuesta = await fetch("/api/perfil/borrar", {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return respuesta.ok;
}

export async function obtenerLectoresPopulares(
  signal?: AbortSignal,
): Promise<UsuarioPopularDTO[]> {
  const response = await fetch("/api/perfil/populares", {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new Error("No se pudieron cargar los lectores populares.");
  }

  const datos = response.json();

  return datos;
}

export async function obtenerUsuariosPopularesPaginados(
  filtro: FiltroPeriodos,
  paginaActual: number,
  token?: string | null,
  signal?: AbortSignal,
): Promise<UsuarioPopularDTOPaginado> {
  const parametros = new URLSearchParams({
    periodo: filtro,
    page: String(paginaActual),
    size: "25",
  });

  const respuesta = await fetch(
    `/api/perfil/populares/paginados?${parametros.toString()}`,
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
    throw new Error("No se pudieron recuperar los usuarios populares.");
  }

  const datos: UsuarioPopularDTOPaginado = await respuesta.json();

  return datos;
}
