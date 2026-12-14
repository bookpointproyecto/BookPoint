import {
  type ReviewUsuarioDTOPaginado,
  type ReviewDTOPaginado,
  type ReviewPopularDTOPaginado,
  type FiltroPeriodos,
} from "../Datos/Tipos";

export async function recuperarReviewsUsuario(
  parametros: URLSearchParams,
  token: string | null | undefined,
  signal?: AbortSignal,
): Promise<ReviewUsuarioDTOPaginado> {
  const respuesta = await fetch(
    `/api/reviews/usuario?${parametros.toString()}`,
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
    throw new Error("No se pudieron recuperar tus reseñas");
  }

  const datos: ReviewUsuarioDTOPaginado = await respuesta.json();

  return datos;
}

export async function recuperarReviewsLibro(
  idObra: string,
  parametros: URLSearchParams,
  token: string | null | undefined,
  signal?: AbortSignal,
): Promise<ReviewDTOPaginado> {
  const respuesta = await fetch(
    `/api/reviews/libro/${encodeURIComponent(idObra)}?${parametros.toString()}`,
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
    throw new Error("No se pudieron recuperar las reseñas");
  }

  const datos: ReviewDTOPaginado = await respuesta.json();

  return datos;
}

export async function eliminarReview(
  idReview: number,
  token: string,
): Promise<void> {
  const parametros = new URLSearchParams({
    idReview: idReview.toString(),
  });

  const respuesta = await fetch(
    `/api/reviews/eliminar?${parametros.toString()}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  );

  if (!respuesta.ok) {
    throw new Error("Error al eliminar la reseña");
  }
}

export async function obtenerReviewsPopulares(
  page: number = 0,
  size: number = 6,
  signal?: AbortSignal,
): Promise<ReviewPopularDTOPaginado> {
  const parametros = new URLSearchParams({
    page: String(page),
    size: String(size),
  });

  const res = await fetch(`/api/reviews/populares?${parametros.toString()}`, {
    method: "GET",

    signal,
  });

  if (!res.ok) {
    throw new Error("Error al recuperar las reseñas populares");
  }

  const respuesta = await res.json();

  return respuesta;
}

export async function obtenerReviewsPopularesPaginadas(
  filtro: FiltroPeriodos,
  paginaActual: number,
  token?: string | null,
  signal?: AbortSignal,
): Promise<ReviewPopularDTOPaginado> {
  const parametros = new URLSearchParams({
    periodo: filtro,
    pageNumber: String(paginaActual),
    pageSize: "25",
  });

  const respuesta = await fetch(
    `/api/reviews/populares?${parametros.toString()}`,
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
    throw new Error(
      "No se pudieron recuperar las reseñas. Inténtalo de nuevo más tarde",
    );
  }

  const datos: ReviewPopularDTOPaginado = await respuesta.json();

  return datos;
}
