import { Heart, EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../Contexto/AuthContext";
import { type ReviewDTO } from "../../Datos/Tipos";
import Puntuacion from "../../Componentes/UI/Puntuacion";
import styles from "./TarjetaReview.module.css";
import ModalConfirmacion from "../../Componentes/UI/ModalConfirmacion";
import { Link } from "react-router";
import { eliminarReview as eliminarReviewApi } from "../../Servicios/ReviewApi";
import {
  guardarLikeReviewApi,
  eliminarLikeReviewApi,
} from "../../Servicios/LikesAPI";

function TarjetaReview({
  review,
  actualizarLikeReview,
  miReview,
  editarReview,
  eliminarMiReview,
}: {
  review: ReviewDTO;
  actualizarLikeReview: (idReview: number, usuarioLike: boolean) => void;
  miReview?: boolean;
  editarReview?: (valor: boolean) => void;
  eliminarMiReview?: () => void;
}) {
  const comentarioRef = useRef<HTMLParagraphElement>(null);
  const [textoLargo, setTextoLargo] = useState<boolean>(false);
  const [textoExtendido, setTextoExtendido] = useState(false);
  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);
  const [mostrarModal, setMostrarModal] = useState<boolean>(false);

  const contexto = useAuth();

  const { token, datosPerfil } = contexto;

  useEffect(() => {
    const mostrarBoton = () => {
      if (textoExtendido) return;
      const comentario = comentarioRef.current;

      if (comentario) {
        setTextoLargo(comentario.scrollHeight > comentario.clientHeight);
      }
    };
    mostrarBoton();
  }, [textoExtendido, review.texto]);

  const contenedorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detectarClick = (event: PointerEvent) => {
      if (!contenedorRef) return;
      if (
        contenedorRef.current &&
        event.target instanceof Node &&
        !contenedorRef.current.contains(event.target)
      ) {
        setMostrarDesplegable(false);
      }
    };

    document.addEventListener("pointerdown", detectarClick);

    return () => document.removeEventListener("pointerdown", detectarClick);
  }, []);

  const gestionarLikes = async () => {
    if (!token) return;
    try {
      if (review.usuarioLike) {
        await eliminarLikeReviewApi(review.id, token);
        actualizarLikeReview(review.id, false);
      } else {
        await guardarLikeReviewApi(review.id, token);
        actualizarLikeReview(review.id, true);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      } else {
        console.log(
          review.usuarioLike
            ? "Error al borrar el like"
            : "Error al guardar el like",
        );
      }
    }
  };

  const eliminarReview = async () => {
    if (!token) return;
    try {
      await eliminarReviewApi(review.id, token);
      eliminarMiReview?.();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className={styles.contenedor}>
      <Link
        className={styles.avatar}
        to={`/biblioteca/${encodeURIComponent(review.nombreUsuario)}/libros`}
      >
        <img
          src={
            miReview
              ? (datosPerfil?.imagenPerfil ?? "/UsuarioIcono.png")
              : (review.imagenPerfil ?? "/UsuarioIcono.png")
          }
          alt="Avatar del usuario"
        />
      </Link>

      <div className={styles.contenido}>
        <div className={styles.cabecera}>
          <div className={styles.datosUsuario}>
            <Link
              className={styles.nombreUsuario}
              to={`/biblioteca/${encodeURIComponent(review.nombreUsuario)}/libros`}
            >
              {review.nombre}
            </Link>

            <span className={styles.fecha}>
              {new Intl.DateTimeFormat("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              }).format(new Date(review.fechaCreacion))}
            </span>

            <Puntuacion
              puntuacion={review.puntuacion}
              soloLectura={true}
              size={15}
            />
          </div>

          {miReview && (
            <div className={styles.opciones} ref={contenedorRef}>
              <button
                type="button"
                className={styles.botonMenu}
                onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
              >
                <EllipsisVertical size={18} />
              </button>
              {mostrarDesplegable && (
                <div className={styles.menuDesplegable}>
                  <button
                    type="button"
                    className={styles.opcionMenu}
                    onClick={() => {
                      setMostrarDesplegable(false);
                      editarReview?.(true);
                    }}
                  >
                    <Pencil size={16} />
                    Editar
                  </button>
                  <button
                    type="button"
                    className={`${styles.opcionMenu} ${styles.eliminar}`}
                    onClick={() => {
                      setMostrarDesplegable(false);
                      setMostrarModal(true);
                    }}
                  >
                    <Trash2 size={16} />
                    Eliminar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className={styles.cuerpo}>
          <p
            ref={comentarioRef}
            className={`${styles.comentario} ${
              textoExtendido ? styles.extendido : ""
            }`}
          >
            {review.texto}
          </p>

          {textoLargo && (
            <button
              type="button"
              className={styles.botonExpandir}
              onClick={() => setTextoExtendido((prev) => !prev)}
            >
              {textoExtendido ? "Mostrar menos" : "Mostrar más"}
            </button>
          )}

          <div className={styles.acciones}>
            <div className={styles.likes}>
              <button
                type="button"
                onClick={() => gestionarLikes()}
                disabled={miReview || !token}
                className={`${styles.botonLike} ${
                  miReview || !token ? styles.personal : ""
                }`}
              >
                <Heart
                  size={15}
                  fill={
                    review.usuarioLike
                      ? "var(--color-primary)"
                      : "var(--color-text-secondary)"
                  }
                  strokeWidth={0}
                />
              </button>

              <span className={styles.cantidadLikes}>
                {review.numeroLikes} me gusta
              </span>
            </div>
          </div>
        </div>
      </div>

      <ModalConfirmacion
        abierto={mostrarModal}
        titulo="Eliminar reseña"
        mensaje="¿Estás seguro de que quieres eliminar esta reseña?"
        onCancelar={() => setMostrarModal(false)}
        onConfirmar={eliminarReview}
      />
    </section>
  );
}

export default TarjetaReview;
