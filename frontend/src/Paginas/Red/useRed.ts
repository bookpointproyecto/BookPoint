import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";

import { type UsuarioSeguimientoDTO } from "../../Datos/Tipos";
import { recuperarUsuariosSeguimiento } from "../../Servicios/RedApi";
import { actualizarSeguimiento } from "../../Servicios/SeguimientoApi";

export function useRed(
  nombreUsuario: string | undefined,
  token: string | null | undefined,
) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tipo = searchParams.get("tipo");

  const [usuarios, setUsuarios] = useState<UsuarioSeguimientoDTO[]>([]);

  const [cargando, setCargando] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(false);

  const elementoFinalRef = useRef<HTMLDivElement | null>(null);

  const cambiarTipo = (nuevoTipo: "seguidores" | "siguiendo") => {
    if (tipo === nuevoTipo) return;

    setUsuarios([]);
    setPaginaActual(0);
    setUltimaPagina(false);
    setCargando(true);
    setCargandoMas(false);

    setSearchParams({ tipo: nuevoTipo });
  };

  useEffect(() => {
    if (!nombreUsuario || !tipo) return;

    const controller = new AbortController();

    const recuperarUsuarios = async () => {
      const parametros = new URLSearchParams({
        tipo,
        pageNumber: String(paginaActual),
        pageSize: "25",
      });

      if (paginaActual === 0) {
        setCargando(true);
        setCargandoMas(false);
      } else {
        setCargandoMas(true);
      }

      try {
        const datos = await recuperarUsuariosSeguimiento(
          nombreUsuario,
          parametros,
          token,
          controller.signal,
        );

        if (controller.signal.aborted) return;

        setUsuarios((usuariosAnteriores) =>
          paginaActual === 0
            ? datos.contenido
            : [...usuariosAnteriores, ...datos.contenido],
        );

        setUltimaPagina(datos.ultimaPagina);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error(error.message);
        }
        setUltimaPagina(true);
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
  }, [nombreUsuario, token, tipo, paginaActual]);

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

  const gestionarFollow = async (persona: UsuarioSeguimientoDTO) => {
    if (!token) return;

    const seguir = !persona.userFollow;

    try {
      await actualizarSeguimiento(persona.nombreUsuario, token, seguir);

      setUsuarios((anteriores) =>
        anteriores.map((usuario) =>
          usuario.nombreUsuario === persona.nombreUsuario
            ? { ...usuario, userFollow: seguir }
            : usuario,
        ),
      );
    } catch (error) {
      console.error(error);
    }
  };

  return {
    usuarios,
    cargando,
    cargandoMas,
    elementoFinalRef,
    tipo,
    cambiarTipo,
    gestionarFollow,
  };
}
