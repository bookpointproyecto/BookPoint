import { useEffect, useRef, useState } from "react";
import {
  type DetalleLibroDTO,
  type FiltroEstado,
  type tipoOrdenacion,
} from "../../Datos/Tipos";
import { recuperarLibrosBiblioteca } from "../../Servicios/BibliotecaAPI";

export function useLibroFiltros(
  nombreUsuario: string | undefined,
  estado: FiltroEstado,
  token: string | null | undefined,
) {
  const [libros, setLibros] = useState<DetalleLibroDTO[]>([]);

  const [cargando, setCargando] = useState<boolean>(true);

  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtros, setFiltros] = useState<{
    estado?: FiltroEstado;
    ordenacion: tipoOrdenacion;
    direccion: "ASC" | "DESC";
  }>({
    estado: (estado as FiltroEstado) ?? "Todos",
    ordenacion: "FechaIncorporacion",
    direccion: "ASC",
  });

  const [filtroBuscar, setFiltroBuscar] = useState<string>("");

  const [busquedaAplicada, setBusquedaAplicada] = useState<string>("");

  const [paginaActual, setPaginaActual] = useState<number>(0);

  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

  const [estadoAnterior, setEstadoAnterior] = useState(estado);

  if (estado !== estadoAnterior) {
    setEstadoAnterior(estado);

    setFiltros((prev) => ({
      ...prev,
      estado,
    }));
  }

  function cambiarFiltro(filtro: {
    estado?: FiltroEstado;
    ordenacion: tipoOrdenacion;
    direccion: "ASC" | "DESC";
  }) {
    const mismoFiltro =
      (filtros.estado ?? "Todos") === (filtro.estado ?? "Todos") &&
      filtros.ordenacion === filtro.ordenacion &&
      filtros.direccion === filtro.direccion;

    if (mismoFiltro) return;

    setFiltros(filtro);

    setPaginaActual(0);
  }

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
    if (!nombreUsuario) return;

    const controller = new AbortController();

    const recuperarLibros = async () => {
      const parametros = new URLSearchParams({
        nombreUsuario: nombreUsuario,
        pageNumber: String(paginaActual),
        pageSize: "25",
        sortField: filtros.ordenacion,
        sortDir: filtros.direccion,
        busqueda: busquedaAplicada,
      });

      if (filtros.estado && filtros.estado !== "Todos") {
        parametros.set("estado", filtros.estado);
      }

      if (paginaActual === 0) {
        setCargando(true);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await recuperarLibrosBiblioteca(
          parametros,
          token,
          controller.signal,
        );

        if (paginaActual !== 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }

        if (controller.signal.aborted) return;

        setLibros((librosAnteriores) =>
          paginaActual === 0
            ? datos.contenido
            : [...librosAnteriores, ...datos.contenido],
        );

        setUltimaPagina(datos.ultima);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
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

    recuperarLibros();

    return () => controller.abort();
  }, [
    nombreUsuario,
    token,
    paginaActual,
    filtros.estado,
    filtros.ordenacion,
    filtros.direccion,
    busquedaAplicada,
  ]);

  useEffect(() => {
    const elemento = elementoFinalRef.current;
    if (!elemento) return;

    if (!elemento || cargando || cargandoMas || ultimaPagina) {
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
  }, [cargando, cargandoMas, ultimaPagina]);

  return {
    libros,
    setLibros,
    cargando,
    cargandoMas,
    filtros,
    filtroBuscar,
    setFiltroBuscar,
    busquedaAplicada,
    elementoFinalRef,
    cambiarFiltro,
  };
}
