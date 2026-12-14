import {
  type ColeccionesInicioDTO,
  type FiltroPeriodos,
  type ColeccionDTOPaginado as ColeccionDTOPaginado,
} from "../Datos/Tipos";

export async function recuperarColeccionesInicio(): Promise<ColeccionesInicioDTO> {
  const respuesta = await fetch("/api/colecciones", {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!respuesta.ok) {
    throw new Error("No se pudieron recuperar las colecciones");
  }

  const datos: ColeccionesInicioDTO = await respuesta.json();

  return datos;
}

export async function recuperarColeccionPaginada(
  tipo: string,
  filtro: FiltroPeriodos,
  paginaActual: number,
  token?: string | null,
  signal?: AbortSignal,
): Promise<ColeccionDTOPaginado> {
  const parametros = new URLSearchParams({
    periodo: filtro,
    pageNumber: String(paginaActual),
    pageSize: "25",
  });

  const respuesta = await fetch(
    `/api/colecciones/${tipo}?${parametros.toString()}`,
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
      "No se pudo recuperar los libros.Intentalo de nuevo mas tarde",
    );
  }

  const datos: ColeccionDTOPaginado = await respuesta.json();

  return datos;
}
