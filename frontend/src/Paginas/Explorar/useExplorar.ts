import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { type LibroResumenDTO } from "../../Datos/Tipos";
import { type FiltrosLibros } from "./SeccionGeneros";
import { recuperarLibros } from "../../Servicios/ExplorarAPI";

export function useExplorar() {
  const [searchParams] = useSearchParams();

  const [libros, setLibros] = useState<LibroResumenDTO[]>([]);
  const [filtros, setFiltros] = useState<FiltrosLibros>({
    genero: null,
    orden: "rating",
    pagina: 1,
  });
  const [resultados, setResultados] = useState<number>(0);
  const [cargando, setCargando] = useState(true);
  const [cargarMas, setCargarMas] = useState(false);

  const busquedaInicial = searchParams.get("busqueda") ?? "";
  const [busqueda, setBusqueda] = useState<string>(busquedaInicial);
  const [busquedaAplicada, setBusquedaAplicada] =
    useState<string>(busquedaInicial);

  const [error, setError] = useState<string>("");

  const elementoFinalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setBusquedaAplicada(busqueda.trim());

      setFiltros((anterior) =>
        anterior.pagina === 1 ? anterior : { ...anterior, pagina: 1 },
      );
    }, 500);

    return () => clearTimeout(timeout);
  }, [busqueda]);

  useEffect(() => {
    const controller = new AbortController();
    let activo = true;

    const peticion = async () => {
      if (filtros.pagina === 1) {
        setCargando(true);
        setCargarMas(false);
      } else {
        setCargarMas(true);
      }

      try {
        const parametros = new URLSearchParams({
          orden: filtros.orden,
          pagina: String(filtros.pagina),
          limite: "30",
        });

        if (busquedaAplicada) {
          parametros.set("busqueda", busquedaAplicada);
        }

        if (filtros.genero != null) {
          parametros.set("genero", filtros.genero);
        }

        const datos = await recuperarLibros(parametros, controller.signal);

        if (!activo) return;

        if (filtros.pagina === 1) {
          setLibros(datos.libros);
          setResultados(datos.totalResultados);
        } else {
          setLibros((librosAnteriores) => [
            ...librosAnteriores,
            ...datos.libros,
          ]);
        }
      } catch (error) {
        if (activo && error instanceof Error) {
          setError(error.message);
        }
        console.log(error);
      } finally {
        if (activo) {
          if (filtros.pagina === 1) {
            setCargando(false);
          } else {
            setCargarMas(false);
          }
        }
      }
    };

    peticion();

    return () => {
      activo = false;
      controller.abort();
    };
  }, [filtros, busquedaAplicada]);

  useEffect(() => {
    const elemento = elementoFinalRef.current;

    if (!elemento || cargando || cargarMas || libros.length >= resultados) {
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        const entrada = entradas[0];

        if (entrada.isIntersecting) {
          setFiltros((anterior) => ({
            ...anterior,
            pagina: anterior.pagina + 1,
          }));
        }
      },
      { rootMargin: "0px", threshold: 0 },
    );

    observer.observe(elemento);

    return () => observer.disconnect();
  }, [cargando, cargarMas, libros.length, resultados]);

  const cambiarGenero = (subjectKey: string | null) => {
    setFiltros((anterior) => ({
      ...anterior,
      genero: subjectKey,
      pagina: 1,
    }));
  };

  const cambiarOrden = (orden: FiltrosLibros["orden"]) => {
    setFiltros((anterior) => ({
      ...anterior,
      orden,
      pagina: 1,
    }));
  };

  return {
    libros,
    filtros,
    cargando,
    cargarMas,
    busqueda,
    setBusqueda,
    error,
    elementoFinalRef,
    cambiarGenero,
    cambiarOrden,
  };
}
