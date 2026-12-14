import { useEffect, useRef, useState } from "react";
import { type ListaCompletaDTO, type tipoOrdenacion } from "../../Datos/Tipos";
import { recuperarLibrosLista } from "../../Servicios/ListasApi";
function useListasFiltro(
  id: string | undefined,
  nombreUsuario: string | undefined,
  token: string | null | undefined,
) {
  const [lista, setLista] = useState<ListaCompletaDTO | null>(null);

  const [cargando, setCargando] = useState<boolean>(true);

  const [filtroBuscar, setFiltroBuscar] = useState<string>("");

  const [busquedaAplicada, setBusquedaAplicada] = useState<string>("");

  const [paginaActual, setPaginaActual] = useState(0);
  const [ultimaPagina, setUltimaPagina] = useState(true);
  const [cargandoMas, setCargandoMas] = useState(false);

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

  const [filtros, setFiltros] = useState<{
    ordenacion: tipoOrdenacion;
    direccion: "ASC" | "DESC";
  }>({
    ordenacion: "FechaIncorporacion",
    direccion: "ASC",
  });

  const [recargarLista, setRecargarLista] = useState<number>(0);

  const actualizarLista = () => {
    setPaginaActual(0);
    setRecargarLista((valor) => valor + 1);
  };

  const cambiarFiltro = (filtro: {
    ordenacion: tipoOrdenacion;
    direccion: "ASC" | "DESC";
  }) => {
    setFiltros(filtro);
    setPaginaActual(0);
  };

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

      if (paginaActual === 0) {
        setCargando(true);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await recuperarLibrosLista(
          id,
          parametros,
          token,
          controller.signal,
        );

        if (paginaActual !== 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }
        if (controller.signal.aborted) return;

        setLista((lista) =>
          paginaActual === 0 || lista === null
            ? datos.contenido
            : {
                ...lista,
                libros: [...lista.libros, ...datos.contenido.libros],
              },
        );

        setUltimaPagina(datos.ultimaPagina);
      } catch (error) {
        if (!controller.signal.aborted) {
          if (error instanceof Error) {
            console.log(error.message);
          } else {
            console.log("Error al recuperar los libros");
          }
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
    id,
    busquedaAplicada,
    paginaActual,
    filtros.direccion,
    filtros.ordenacion,
    recargarLista,
  ]);

  return {
    lista,
    setLista,
    cargando,
    filtroBuscar,
    setFiltroBuscar,
    busquedaAplicada,
    cargandoMas,
    elementoFinalRef,
    filtros,
    cambiarFiltro,
    actualizarLista,
  };
}

export default useListasFiltro;
