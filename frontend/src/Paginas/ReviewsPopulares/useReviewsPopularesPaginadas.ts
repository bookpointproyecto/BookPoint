import { useState, useEffect, useRef } from "react";
import { type FiltroPeriodos, type ReviewPopular } from "../../Datos/Tipos";
import { obtenerReviewsPopularesPaginadas } from "../../Servicios/ReviewApi";

export function useReviewsPopularesPaginadas(token?: string | null) {
  const [reviews, setReviews] = useState<ReviewPopular[]>([]);

  const [cargando, setCargando] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtro, setFiltro] = useState<FiltroPeriodos>("Ultimo mes");

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);

  const [error, setError] = useState<string>("");

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const recuperarReviews = async () => {
      setError("");

      if (paginaActual === 0) {
        setCargando(true);
        setCargandoMas(false);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await obtenerReviewsPopularesPaginadas(
          filtro,
          paginaActual,
          token,
          controller.signal,
        );

        if (paginaActual !== 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }

        if (controller.signal.aborted) return;

        setReviews((reviewsAnteriores) =>
          paginaActual === 0
            ? datos.contenido
            : [...reviewsAnteriores, ...datos.contenido],
        );

        setUltimaPagina(datos.ultimaPagina);
        if (paginaActual >= 3) {
          setUltimaPagina(true);
        }
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          if (paginaActual === 0) {
            setCargando(false);
          } else {
            setCargandoMas(false);
          }
        }
      }
    };

    recuperarReviews();

    return () => controller.abort();
  }, [token, paginaActual, filtro]);

  useEffect(() => {
    const elemento = elementoFinalRef.current;
    if (!elemento) return;

    if (
      !elemento ||
      cargando ||
      cargandoMas ||
      ultimaPagina ||
      error ||
      reviews.length === 0
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        const entrada = entradas[0];

        if (entrada.isIntersecting) {
          setPaginaActual((pagina) => pagina + 1);
        }
      },
      {
        rootMargin: "0px",
        threshold: 0,
      },
    );

    observer.observe(elemento);

    return () => observer.disconnect();
  }, [cargando, cargandoMas, ultimaPagina, error, reviews.length]);

  function cambiarFiltro(nuevoFiltro: FiltroPeriodos) {
    if (filtro === nuevoFiltro) return;

    setFiltro(nuevoFiltro);
    setPaginaActual(0);
  }

  return {
    reviews,
    setReviews,
    cargando,
    cargandoMas,
    filtro,
    error,
    elementoFinalRef,
    cambiarFiltro,
  };
}
