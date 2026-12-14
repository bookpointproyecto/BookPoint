import { useEffect, useState } from "react";
import { type ReviewPopular } from "../Datos/Tipos";
import { obtenerReviewsPopulares } from "../Servicios/ReviewApi";

export function useReviewsPopulares(page: number, size: number) {
  const [reviews, setReviews] = useState<ReviewPopular[]>([]);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);
  const [cargando, setCargando] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setCargando(true);
      try {
        const datos = await obtenerReviewsPopulares(
          page,
          size,
          controller.signal,
        );

        if (controller.signal.aborted) return;

        setReviews(datos.contenido);
        setUltimaPagina(datos.ultimaPagina);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargar();

    return () => controller.abort();
  }, [page, size]);

  return { reviews, ultimaPagina, cargando };
}
