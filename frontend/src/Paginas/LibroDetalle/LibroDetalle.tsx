import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router";
import SinPortada from "../../assets/SinPortada.jpg";
import styles from "./LibroDetalle.module.css";
import SeccionReview from "./SeccionReview";
import BotonEstado from "../../Componentes/UI/BotonEstado";
import Puntuacion from "../../Componentes/UI/Puntuacion";
import { useAuth } from "../../Contexto/AuthContext";
import { useDetalleLibro } from "./UseDetalleLibro";

function LibroDetalle({ editar }: { editar: boolean }) {
  const { token } = useAuth();
  const { id } = useParams();

  const { libro, cargandoDatos, error, actualizarEstadoLibro } =
    useDetalleLibro(id, token);

  const [descripcionExpandida, setDescripcionExpandida] = useState(false);
  const descripcionRef = useRef<HTMLParagraphElement>(null);
  const [textoLargo, setTextoLargo] = useState(false);

  useEffect(() => {
    const elemento = descripcionRef.current;
    if (!elemento) return;

    setTextoLargo(elemento.scrollHeight > elemento.clientHeight);
  }, [libro?.descripcion]);

  return (
    <main className={styles.contenedor}>
      <div className={styles.contenido}>
        {!libro ? (
          <p className={styles.mensajeCarga}>{error ?? "Cargando libro..."}</p>
        ) : (
          <div className={styles.distribucionLibro}>
            <div className={styles.contenedorPortada}>
              <img
                className={styles.portada}
                src={libro.cover || SinPortada}
                alt={`Portada de ${libro.titulo}`}
              />
            </div>

            <div className={styles.columnaInformacion}>
              <div className={styles.informacionLibro}>
                <div className={styles.cabeceraLibro}>
                  <div className={styles.datosGenerales}>
                    <div className={styles.tituloAutor}>
                      <h1>{libro.titulo}</h1>
                      <p className={styles.autor}>{libro.autor}</p>
                    </div>

                    {(libro.fechaPublicacion != null ||
                      libro.numeroPaginas != null) && (
                      <div className={styles.datosEdicion}>
                        {libro.fechaPublicacion != null && (
                          <span>{libro.fechaPublicacion}</span>
                        )}

                        {libro.fechaPublicacion != null &&
                          libro.numeroPaginas != null && (
                            <span
                              className={styles.separador}
                              aria-hidden="true"
                            >
                              ·
                            </span>
                          )}

                        {libro.numeroPaginas != null && (
                          <span>{libro.numeroPaginas} páginas</span>
                        )}
                      </div>
                    )}

                    <div className={styles.puntuacion}>
                      <Puntuacion
                        puntuacion={libro.puntuacion ?? 0}
                        soloLectura={true}
                        size={26}
                      />
                      <span>
                        {libro.puntuacion != null && libro.puntuacion > 0
                          ? Number(libro.puntuacion).toFixed(1)
                          : 0}
                      </span>
                    </div>

                    <div className={styles.contenedorBotonEstado}>
                      <BotonEstado
                        libro={libro}
                        actualizarEstadoLibro={actualizarEstadoLibro}
                      />
                    </div>
                  </div>
                </div>

                <section className={styles.descripcion}>
                  <div className={styles.cabeceraBarra}>
                    <h2>Sinopsis</h2>
                  </div>

                  {libro.descripcion ? (
                    <>
                      <p
                        ref={descripcionRef}
                        className={`${styles.descripcionTexto} ${
                          descripcionExpandida
                            ? styles.descripcionTextoExpandida
                            : ""
                        }`}
                      >
                        {libro.descripcion}
                      </p>

                      {textoLargo && (
                        <button
                          type="button"
                          className={styles.descripcionBoton}
                          onClick={() =>
                            setDescripcionExpandida((expandida) => !expandida)
                          }
                        >
                          {descripcionExpandida
                            ? "Mostrar menos"
                            : "Mostrar más"}
                        </button>
                      )}
                    </>
                  ) : (
                    <p className={styles.descripcionVacia}>
                      {cargandoDatos
                        ? "Cargando datos..."
                        : "Todavía no hay una descripción disponible."}
                    </p>
                  )}
                </section>

                {error && <p className={styles.mensajeError}>{error}</p>}
              </div>

              <div className={styles.reviews}>
                <SeccionReview editarInicial={editar} libro={libro} />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default LibroDetalle;
