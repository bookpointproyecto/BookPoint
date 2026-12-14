import styles from "./Libros.module.css";
import Coleccion from "../../Componentes/Coleccion/Coleccion";
import { useEffect, useState } from "react";
import {
  type DetalleLibroDTO,
  type DetalleLibroDTOPaginado,
  type EstadoLibro,
} from "../../Datos/Tipos";
import { useAuth } from "../../Contexto/AuthContext";
import { useParams } from "react-router";
import { recuperarLibrosBiblioteca } from "../../Servicios/BibliotecaAPI";

function Libros() {
  const [quieroLeer, setQuieroLeer] = useState<DetalleLibroDTO[]>([]);
  const [leyendo, setLeyendo] = useState<DetalleLibroDTO[]>([]);
  const [terminados, setTerminados] = useState<DetalleLibroDTO[]>([]);
  const [cargando, setCargando] = useState(true);

  const contexto = useAuth();

  const { token, usuario } = contexto;
  const { nombreUsuario } = useParams();

  const perfilPropio = Boolean(
    token && usuario?.nombreUsuario === nombreUsuario,
  );

  useEffect(() => {
    if (!nombreUsuario) return;

    const controller = new AbortController();

    const obtenerLibrosPorEstado = async (
      estado: EstadoLibro,
    ): Promise<DetalleLibroDTO[]> => {
      setCargando(true);
      const parametros = new URLSearchParams({
        nombreUsuario: nombreUsuario,
        pageNumber: "0",
        pageSize: "16",
        sortField: "FechaIncorporacion",
        sortDir: "DESC",
        estado: estado,
        busqueda: "",
      });

      const datos: DetalleLibroDTOPaginado = await recuperarLibrosBiblioteca(
        parametros,
        token,
        controller.signal,
      );

      return datos.contenido;
    };

    const obtenerLibros = async () => {
      try {
        const [datosLeyendo, datosTerminados, datosQuieroLeer] =
          await Promise.all([
            obtenerLibrosPorEstado("Leyendo"),
            obtenerLibrosPorEstado("Terminado"),
            obtenerLibrosPorEstado("Quiero leer"),
          ]);

        if (controller.signal.aborted) return;

        setLeyendo(datosLeyendo);
        setTerminados(datosTerminados);
        setQuieroLeer(datosQuieroLeer);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error al obtener los libros:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    obtenerLibros();

    return () => controller.abort();
  }, [token, nombreUsuario]);

  if (cargando) {
    return (
      <div className={styles.contenedor}>
        <p className={styles.mensajeEstado}>Cargando biblioteca...</p>
      </div>
    );
  }

  const sinLibros =
    quieroLeer.length === 0 && leyendo.length === 0 && terminados.length === 0;

  return (
    <div className={styles.contenedor}>
      {sinLibros ? (
        <p className={styles.mensajeEstado}>
          {perfilPropio
            ? "Todavía no has añadido ningún libro a tu biblioteca."
            : `${nombreUsuario} todavía no ha añadido ningún libro a su biblioteca.`}
        </p>
      ) : (
        <div className={styles.listaColecciones}>
          {leyendo.length > 0 && (
            <section className={styles.coleccion}>
              <Coleccion
                titulo="Leyendo"
                libros={leyendo}
                anidada
                compacta
                urlDestino="../libroFiltros?estado=Leyendo"
              />
            </section>
          )}

          {terminados.length > 0 && (
            <section className={styles.coleccion}>
              <Coleccion
                titulo="Terminado"
                libros={terminados}
                anidada
                compacta
                urlDestino="../libroFiltros?estado=Terminado"
              />
            </section>
          )}

          {quieroLeer.length > 0 && (
            <section className={styles.coleccion}>
              <Coleccion
                titulo="Quiero leer"
                libros={quieroLeer}
                anidada
                compacta
                urlDestino="../libroFiltros?estado=Quiero%20leer"
              />
            </section>
          )}
        </div>
      )}
    </div>
  );
}

export default Libros;
