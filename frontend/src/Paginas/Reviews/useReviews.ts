import { useEffect, useRef, useState } from "react";
import { type FiltrosReviews, type ReviewUsuarioDTO } from "../../Datos/Tipos";
import {
  recuperarReviewsUsuario,
  eliminarReview as eliminarReviewAPI,
} from "../../Servicios/ReviewApi";
import { toast } from "sonner";

export function useReviews(
  nombreUsuario: string | undefined,
  token: string | null | undefined,
) {
  const [reviews, setReviews] = useState<ReviewUsuarioDTO[]>([]);

  const [cargando, setCargando] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtro, setFiltro] = useState<FiltrosReviews>("Más recientes");

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);

  const [busquedaAplicada, setBusquedaAplicada] = useState<string>("");
  const [filtroBuscar, setFiltroBuscar] = useState<string>("");

  const elementoFinalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const nuevaBusqueda = filtroBuscar.trim();

      if (nuevaBusqueda !== busquedaAplicada) {
        setBusquedaAplicada(nuevaBusqueda);
        setPaginaActual(0);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [filtroBuscar, busquedaAplicada]);

  useEffect(() => {
    const elemento = elementoFinalRef.current;

    if (!elemento || cargando || cargandoMas || ultimaPagina) {
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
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
  }, [cargando, cargandoMas, ultimaPagina]);

  useEffect(() => {
    if (!nombreUsuario) return;

    const controller = new AbortController();

    const cargarReviews = async () => {
      if (paginaActual === 0) {
        setCargando(true);
      } else {
        setCargandoMas(true);
      }

      const parametros = new URLSearchParams({
        nombreUsuario,
        pageNumber: String(paginaActual),
        pageSize: "25",
        sortField: filtro,
        busqueda: busquedaAplicada,
      });

      try {
        const datos = await recuperarReviewsUsuario(
          parametros,
          token,
          controller.signal,
        );

        await new Promise<void>((resolve) => setTimeout(resolve, 500));

        if (!controller.signal.aborted) {
          setReviews((anteriores) =>
            paginaActual === 0
              ? datos.contenido
              : [...anteriores, ...datos.contenido],
          );

          setUltimaPagina(datos.ultimaPagina);
        }
      } catch (error) {
        if (!controller.signal.aborted && error instanceof Error) {
          console.log(error.message);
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

    cargarReviews();

    return () => controller.abort();
  }, [token, nombreUsuario, filtro, busquedaAplicada, paginaActual]);

  const eliminarReview = async (idReview: number) => {
    if (!token) return;

    try {
      await eliminarReviewAPI(idReview, token);

      setReviews((anteriores) =>
        anteriores.filter((review) => review.id !== idReview),
      );

      toast.success("Reseña eliminada");
    } catch (error) {
      toast("No se pudo completar la operación");
      console.error(error);
    }
  };

  function cambiarFiltro(nuevoFiltro: FiltrosReviews) {
    if (nuevoFiltro === filtro) return;

    setPaginaActual(0);
    setFiltro(nuevoFiltro);
  }

  return {
    reviews,
    cargando,
    cargandoMas,
    filtro,
    filtroBuscar,
    setFiltroBuscar,
    elementoFinalRef,
    cambiarFiltro,
    eliminarReview,
    busquedaAplicada,
  };
}
