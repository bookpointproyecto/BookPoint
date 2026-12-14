import { useEffect, useRef, useState } from "react";
import { type ActividadDTO } from "../../Datos/Tipos";
import { recuperarActividades } from "../../Servicios/ActividadAPI";

export function useFeed(token: string | null | undefined) {
  const [actividades, setActividades] = useState<ActividadDTO[]>([]);

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(false);

  const [cargandoActividades, setCargandoActividades] = useState<boolean>(true);
  const [cargarMas, setCargarMas] = useState<boolean>(false);

  const elementoFinalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elemento = elementoFinalRef.current;

    if (!elemento || cargandoActividades || cargarMas || ultimaPagina) {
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
  }, [cargandoActividades, cargarMas, ultimaPagina]);

  useEffect(() => {
    if (!token) return;

    const obtenerActividades = async () => {
      if (paginaActual === 0) {
        setCargandoActividades(true);
      } else {
        setCargarMas(true);
      }

      try {
        const parametros = new URLSearchParams({
          pageNumber: String(paginaActual),
          pageSize: "25",
        });

        const datos = await recuperarActividades(parametros, token);

        setActividades((actividadesAnteriores) =>
          paginaActual === 0
            ? datos.contenido
            : [...actividadesAnteriores, ...datos.contenido],
        );

        setUltimaPagina(datos.ultimaPagina);
      } catch (error) {
        console.error(error);
      } finally {
        setCargandoActividades(false);
        setCargarMas(false);
      }
    };

    obtenerActividades();
  }, [token, paginaActual]);

  return {
    actividades,
    cargarMas,
    elementoFinalRef,
  };
}
