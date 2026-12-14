import { Link } from "react-router";
import { type ActividadDTO } from "../../Datos/Tipos";
import Puntuacion from "./../UI/Puntuacion";
import { useEffect, useRef, useState } from "react";
import fechaRelativa from "../../Componentes/Utilidades/Fecha";
import styles from "./TarjetaFeed.module.css";
import SinPortada from "../../assets/SinPortada.jpg";

function TarjetaFeed({ actividad }: { actividad: ActividadDTO }) {
  const textoEstado =
    actividad.estado === "Quiero Leer"
      ? "Quiere leer"
      : actividad.estado === "Leyendo"
        ? "Está leyendo"
        : "Terminó";

  const textoReviewRef = useRef<HTMLParagraphElement>(null);

  const [textoLargo, setTextoLargo] = useState<boolean>(false);

  const [textoExpandido, setTextoExpandido] = useState<boolean>(false);

  useEffect(() => {
    const elemento = textoReviewRef.current;
    if (!elemento) return;
    setTextoLargo(elemento.scrollHeight > elemento.clientHeight);
  }, [actividad.textoReview]);

  if (actividad.tipoActividad === "nuevoEstado") {
    return (
      <div className={styles.tarjetaEstado}>
        <div className={styles.cabeceraEstado}>
          <Link
            to={`/biblioteca/${encodeURIComponent(actividad.nombreUsuario)}/libros`}
            className={styles.imagenPerfil}
          >
            <img
              src={actividad.imagenPerfil ?? "/UsuarioIcono.png"}
              alt="Imagen de perfil"
            />
          </Link>

          <Link
            to={`/biblioteca/${encodeURIComponent(actividad.nombreUsuario)}/libros`}
            className={styles.nombreUsuario}
          >
            <span>{actividad.nombre}</span>
          </Link>

          <span>·</span>

          <span className={styles.fechaActividad}>
            {fechaRelativa(actividad.fechaActividad)}
          </span>
        </div>

        <div className={styles.cuerpoEstado}>
          <Link
            to={`detalle/${actividad.idEdicion}`}
            className={styles.portadaLibro}
          >
            <img
              src={actividad.cover ? actividad.cover : SinPortada}
              alt="Cover"
            />
          </Link>

          <div className={styles.informacionEstado}>
            <Link to="" className={styles.enlaceEstado}>
              {textoEstado}
            </Link>

            <Link
              to={`detalle/${actividad.idEdicion}`}
              className={styles.tituloEstado}
            >
              {actividad.titulo}
            </Link>

            <span className={styles.autorEstado}>{actividad.autor}</span>
          </div>
        </div>
      </div>
    );
  }

  if (actividad.tipoActividad === "nuevaReview") {
    return (
      <div className={styles.tarjetaReview}>
        <div className={styles.cabeceraReview}>
          <Link
            to={`/biblioteca/${encodeURIComponent(actividad.nombreUsuario)}/libros`}
            className={styles.imagenPerfil}
          >
            <img
              src={actividad.imagenPerfil ?? "/UsuarioIcono.png"}
              alt="Imagen de perfil"
            />
          </Link>

          <Link
            to={`/biblioteca/${encodeURIComponent(actividad.nombreUsuario)}/libros`}
            className={styles.nombreUsuario}
          >
            <span>{actividad.nombre}</span>
          </Link>

          <span>·</span>

          <span className={styles.fechaActividad}>
            {fechaRelativa(actividad.fechaActividad)}
          </span>
        </div>

        <div className={styles.cuerpoReview}>
          <Link
            to={`detalle/${actividad.idEdicion}`}
            className={styles.portadaLibro}
          >
            <img src={actividad.cover} alt="Cover" />
          </Link>

          <div className={styles.informacionReview}>
            <Link to="" className={styles.enlaceReview}>
              <span>Escribió una review para</span>
            </Link>

            <Link
              to={`detalle/${actividad.idEdicion}`}
              className={styles.tituloReview}
            >
              {actividad.titulo}
            </Link>

            <span className={styles.autorReview}>{actividad.autor}</span>

            <Puntuacion
              puntuacion={actividad.puntuacion}
              soloLectura
              size={15}
            />

            <div className={styles.contenedorTexto}>
              <p
                className={`${styles.textoReview} ${textoExpandido ? styles.expandido : ""}`}
                ref={textoReviewRef}
              >
                {actividad.textoReview}
              </p>

              {textoLargo && (
                <button
                  className={styles.botonTexto}
                  type="button"
                  onClick={() => setTextoExpandido(!textoExpandido)}
                >
                  {textoExpandido ? "Mostrar menos" : "Mostrar más"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default TarjetaFeed;
