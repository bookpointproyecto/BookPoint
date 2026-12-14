import { useEffect, useState } from "react";
import {
  type LibroResumenDTO,
  type EstadoLibro,
  type DetalleLibroDTO,
} from "../../Datos/Tipos";
import { recuperarDetalleLibro } from "../../Servicios/LibrosAPI";

export function useDetalleLibro(
  id: string | undefined,
  token: string | null | undefined,
) {
  const [libro, setLibro] = useState<DetalleLibroDTO | null>(null);
  const [cargandoDatos, setCargandoDatos] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const cargarDetalle = async () => {
      if (!id) {
        setError("No se ha indicado el libro.");
        setCargandoDatos(false);
        return;
      }

      const guardado = localStorage.getItem(`BookPoint:libro:${id}`);

      let tarjeta: LibroResumenDTO | null = null;

      if (guardado) {
        try {
          tarjeta = JSON.parse(guardado) as LibroResumenDTO;

          if (!tarjeta.idObra || !tarjeta.idEdicion) {
            throw new Error("Faltan los identificadores del libro.");
          }

          setLibro({
            ...tarjeta,
            fechaPublicacion: null,
            numeroPaginas: null,
            descripcion: null,
            estado: null,
            fechaIncorporacion: null,
            puntuacion: null,
          });
        } catch {
          setError("No se pudieron recuperar los datos guardados.");
          setCargandoDatos(false);
          return;
        }
      }

      if (controller.signal.aborted) return;

      try {
        const datos = await recuperarDetalleLibro(
          id,
          tarjeta,
          token,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setLibro(datos);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Error al consultar Open Library.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargandoDatos(false);
        }
      }
    };

    cargarDetalle();

    return () => {
      controller.abort();
    };
  }, [id, token]);

  const actualizarEstadoLibro = (estado: EstadoLibro | null) => {
    setLibro((libroActual) =>
      libroActual ? { ...libroActual, estado: estado } : null,
    );
  };

  return {
    libro,
    cargandoDatos,
    error,
    actualizarEstadoLibro,
  };
}
