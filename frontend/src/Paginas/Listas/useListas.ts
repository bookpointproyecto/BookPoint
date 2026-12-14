import { useEffect, useRef, useState } from "react";
import { type ListaCompletaDTO } from "../../Datos/Tipos";
import { recuperarListas } from "../../Servicios/ListasApi";

export function useListas(nombreUsuario: string | undefined) {
  const [listas, setListas] = useState<ListaCompletaDTO[]>([]);

  const [cargandoListas, setCargandoListas] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtroBuscar, setFiltroBuscar] = useState<string>("");
  const [busquedaAplicada, setBusquedaAplicada] = useState<string>("");

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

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

    if (!elemento || cargandoListas || cargandoMas || ultimaPagina) {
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
  }, [cargandoListas, cargandoMas, ultimaPagina]);

  useEffect(() => {
    if (!nombreUsuario) return;

    const controller = new AbortController();

    const cargarListas = async () => {
      const parametros = new URLSearchParams({
        nombreUsuario: nombreUsuario,
        pageNumber: String(paginaActual),
        pageSize: "25",
        busqueda: busquedaAplicada,
      });

      if (paginaActual === 0) {
        setCargandoListas(true);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await recuperarListas(parametros, controller.signal);

        if (paginaActual > 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }

        if (!controller.signal.aborted) {
          setListas((listasAnteriores) =>
            paginaActual === 0
              ? datos.contenido
              : [...listasAnteriores, ...datos.contenido],
          );

          setUltimaPagina(datos.ultimaPagina);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.log(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          if (paginaActual === 0) {
            setCargandoListas(false);
          } else {
            setCargandoMas(false);
          }
        }
      }
    };

    cargarListas();

    return () => controller.abort();
  }, [nombreUsuario, paginaActual, busquedaAplicada]);

  return {
    listas,
    cargandoListas,
    cargandoMas,
    filtroBuscar,
    setFiltroBuscar,
    busquedaAplicada,
    elementoFinalRef,
  };
}
