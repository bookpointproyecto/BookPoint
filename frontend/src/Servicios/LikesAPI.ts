export async function guardarLikeReviewApi(
  idReview: number,
  token: string,
): Promise<void> {
  const parametros = new URLSearchParams({
    idReview: idReview.toString(),
  });

  const respuesta = await fetch(`/api/likes/guardar?${parametros.toString()}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error("Error al guardar el like");
  }
}

export async function eliminarLikeReviewApi(
  idReview: number,
  token: string,
): Promise<void> {
  const parametros = new URLSearchParams({
    idReview: idReview.toString(),
  });

  const respuesta = await fetch(`/api/likes/borrar?${parametros.toString()}`, {
    method: "DELETE",
    headers: {
      "content-type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!respuesta.ok) {
    throw new Error("Error al borrar el like");
  }
}
