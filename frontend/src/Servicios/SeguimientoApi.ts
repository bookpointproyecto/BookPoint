export async function actualizarSeguimiento(
  nombreUsuario: string,
  token: string,
  seguir: boolean,
): Promise<void> {
  const respuesta = await fetch(
    `/api/follows/${encodeURIComponent(nombreUsuario)}`,
    {
      method: seguir ? "POST" : "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!respuesta.ok) {
    throw new Error("Error al gestionar el seguimiento");
  }
}
