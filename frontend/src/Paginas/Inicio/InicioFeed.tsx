import { useEffect, useState } from "react";
import { useAuth } from "../../Contexto/AuthContext";
import { type DetalleLibroDTO } from "../../Datos/Tipos";
import TarjetaFeed from "../../Componentes/Tarjetas/TarjetaFeed";
import { LoaderCircle, ChevronRight } from "lucide-react";
import { Link } from "react-router";

import SinPortada from "../../assets/SinPortada.jpg";
import { useFeed } from "./useFeed";

import { recuperarLibrosBiblioteca } from "../../Servicios/BibliotecaAPI";

import styles from "./InicioFeed.module.css";

function InicioFeed() {
  const contexto = useAuth();
  const token = contexto.token;
  const usuario = contexto.usuario;
  const nombreUsuario = usuario?.nombreUsuario;

  const [librosLeyendo, setLibrosLeyendo] = useState<DetalleLibroDTO[]>([]);

  const { actividades, cargarMas, elementoFinalRef } = useFeed(token);

  useEffect(() => {
    if (!token || !nombreUsuario) return;

    const controller = new AbortController();

    const cargarLibros = async () => {
      const parametros = new URLSearchParams({
        nombreUsuario,
        pageNumber: "0",
        pageSize: "6",
        sortField: "FechaIncorporacion",
        sortDir: "DESC",
        busqueda: "",
        estado: "Leyendo",
      });

      try {
        const datos = await recuperarLibrosBiblioteca(
          parametros,
          token,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setLibrosLeyendo(datos.contenido);
        }
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.log(error.message);
        }
      }
    };

    cargarLibros();

    return () => controller.abort();
  }, [token, nombreUsuario]);

  if (!contexto || !usuario) return null;

  return (
    <div className={styles.contenedor}>
      <main className={styles.cuerpoPrincipal}>
        <div className={styles.gridFeed}>
          <section className={styles.timeline}>
            <div className={styles.cabeceraBarra}>
              <h2>Actividades</h2>
            </div>

            {actividades.length === 0 ? (
              <div className={styles.estadoVacio}>
                <p>No hay actividades recientes.</p>
              </div>
            ) : (
              <div className={styles.listaTimeline}>
                {actividades.map((actividad) => (
                  <article key={actividad.id} className={styles.postTimeline}>
                    <TarjetaFeed actividad={actividad} />
                  </article>
                ))}
              </div>
            )}

            <div ref={elementoFinalRef} className={styles.cargadorScroll}>
              {cargarMas && (
                <LoaderCircle size={28} className={styles.iconoCarga} />
              )}
            </div>
          </section>

          <aside className={styles.columnaLateral}>
            {librosLeyendo.length > 0 && (
              <section className={styles.bloqueLateral}>
                <div className={styles.cabeceraBarra}>
                  <h2>Leyendo ahora</h2>
                  <Link
                    to={`/biblioteca/${encodeURIComponent(usuario.nombreUsuario)}/libroFiltros?estado=Leyendo`}
                  >
                    Ver todos
                  </Link>
                </div>

                <div className={styles.gridMiniPortadas}>
                  {librosLeyendo.slice(0, 3).map((libro) => (
                    <Link
                      key={libro.idObra}
                      to={`/detalle/${libro.idEdicion}`}
                      onClick={() =>
                        localStorage.setItem(
                          `BookPoint:libro:${libro.idEdicion}`,
                          JSON.stringify(libro),
                        )
                      }
                      className={styles.miniPortadaCard}
                      title={libro.titulo}
                    >
                      <img
                        src={libro.cover ? libro.cover : SinPortada}
                        alt={libro.titulo}
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className={styles.bloqueLateral}>
              <div className={styles.cabeceraBarra}>
                <h2>Colecciones</h2>
              </div>

              <nav className={styles.listaEnlaces}>
                <Link to="/colecciones/masPopulares">
                  <span>Libros más populares</span>
                  <ChevronRight size={15} />
                </Link>
                <Link to="/colecciones/masLeidos">
                  <span>Libros más leídos</span>
                  <ChevronRight size={15} />
                </Link>
                <Link to="/colecciones/masValorados">
                  <span>Libros mejor valorados</span>
                  <ChevronRight size={15} />
                </Link>
                <Link to="/reviews/populares">
                  <span>Reseñas populares</span>
                  <ChevronRight size={15} />
                </Link>
                <Link to="/usuarios/populares">
                  <span>Usuarios populares</span>
                  <ChevronRight size={15} />
                </Link>
              </nav>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default InicioFeed;
