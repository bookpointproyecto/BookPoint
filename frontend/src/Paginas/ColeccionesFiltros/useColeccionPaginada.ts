import { useState, useEffect, useRef } from "react";
import { type DetalleLibroDTO, type FiltroPeriodos } from "../../Datos/Tipos";
import { recuperarColeccionPaginada } from "../../Servicios/ColeccionesApi";

export function useColeccionPaginada(
  tipo: string | undefined,
  token?: string | null,
) {
  const [libros, setLibros] = useState<DetalleLibroDTO[]>([]);

  const [cargando, setCargando] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtro, setFiltro] = useState<FiltroPeriodos>("Ultimo mes");

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);

  const [error, setError] = useState<string>("");

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!tipo) return;

    const controller = new AbortController();

    const recuperarLibros = async () => {
      setError("");

      if (paginaActual === 0) {
        setCargando(true);
        setCargandoMas(false);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await recuperarColeccionPaginada(
          tipo,
          filtro,
          paginaActual,
          token,
          controller.signal,
        );

        if (paginaActual !== 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }

        if (controller.signal.aborted) return;

        const librosRecuperados: DetalleLibroDTO[] = datos.contenido.map(
          (libro) => ({
            idObra: libro.idObra,
            idEdicion: libro.idEdicion,
            titulo: libro.titulo,
            autor: libro.autor,
            cover: libro.cover,
            fechaPublicacion: libro.fechaPublicacion,
            numeroPaginas: libro.numeroPaginas,
            descripcion: libro.descripcion,
            estado: libro.estadoUsuario,
            fechaIncorporacion: libro.fechaIncorporacion,
            puntuacion: libro.puntuacion,
          }),
        );

        setLibros((librosAnteriores) =>
          paginaActual === 0
            ? librosRecuperados
            : [...librosAnteriores, ...librosRecuperados],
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

    recuperarLibros();

    return () => controller.abort();
  }, [token, paginaActual, filtro, tipo]);

  useEffect(() => {
    const elemento = elementoFinalRef.current;
    if (!elemento) return;

    if (
      !elemento ||
      cargando ||
      cargandoMas ||
      ultimaPagina ||
      error ||
      libros.length === 0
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
  }, [cargando, cargandoMas, ultimaPagina, error, libros.length]);

  function cambiarFiltro(nuevoFiltro: FiltroPeriodos) {
    if (filtro === nuevoFiltro) return;

    setFiltro(nuevoFiltro);
    setPaginaActual(0);
  }

  return {
    libros,
    setLibros,
    cargando,
    cargandoMas,
    filtro,
    error,
    elementoFinalRef,
    cambiarFiltro,
  };
}
