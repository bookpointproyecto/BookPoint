import { useState, useEffect, useRef } from "react";
import { type FiltroPeriodos, type UsuarioPopularDTO } from "../../Datos/Tipos";
import { obtenerUsuariosPopularesPaginados } from "../../Servicios/PerfilApi";

export function useUsuariosPopularesPaginados(token?: string | null) {
  const [usuarios, setUsuarios] = useState<UsuarioPopularDTO[]>([]);

  const [cargando, setCargando] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtro, setFiltro] = useState<FiltroPeriodos>("Ultimo mes");

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);

  const [error, setError] = useState<string>("");

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const recuperarUsuarios = async () => {
      setError("");

      if (paginaActual === 0) {
        setCargando(true);
        setCargandoMas(false);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await obtenerUsuariosPopularesPaginados(
          filtro,
          paginaActual,
          token,
          controller.signal,
        );

        if (paginaActual !== 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }

        if (controller.signal.aborted) return;

        setUsuarios((usuariosAnteriores) =>
          paginaActual === 0
            ? datos.contenido
            : [...usuariosAnteriores, ...datos.contenido],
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

    recuperarUsuarios();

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
      usuarios.length === 0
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
  }, [cargando, cargandoMas, ultimaPagina, error, usuarios.length]);

  function cambiarFiltro(nuevoFiltro: FiltroPeriodos) {
    if (filtro === nuevoFiltro) return;

    setFiltro(nuevoFiltro);
    setPaginaActual(0);
  }

  return {
    usuarios,
    cargando,
    cargandoMas,
    filtro,
    error,
    elementoFinalRef,
    cambiarFiltro,
  };
}
