import { type ReviewUsuarioDTO } from "../../Datos/Tipos";
import Puntuacion from "../../Componentes/UI/Puntuacion";
import SinPortada from "../../assets/SinPortada.jpg";
import { Link } from "react-router";
import styles from "./TarjetaReviewUsuario.module.css";
import { Trash, Ellipsis, Pencil, Heart } from "lucide-react";
import ModalConfirmacion from "../../Componentes/UI/ModalConfirmacion";
import { useState, useRef, useEffect } from "react";

function TarjetaReviewUsuario({
  review,
  eliminarReview,
  tarjetaBorrar,
}: {
  review: ReviewUsuarioDTO;
  eliminarReview: (id: number) => void;
  tarjetaBorrar: boolean;
}) {
  const [mostrarModal, setMostrarModal] = useState<boolean>(false);

  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);

  const textoReviewRef = useRef<HTMLParagraphElement>(null);
  const contenedorRef = useRef<HTMLDivElement>(null);

  const [textoLargo, setTextoLargo] = useState<boolean>(false);

  const [textoExpandido, setTextoExpandido] = useState<boolean>(false);

  useEffect(() => {
    const elemento = textoReviewRef.current;
    if (!elemento) return;
    setTextoLargo(elemento.scrollHeight > elemento.clientHeight);
  }, [review]);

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

  const guardarLibro = () => {
    localStorage.setItem(
      `BookPoint:libro:${review.libro.idEdicion}`,
      JSON.stringify(review.libro),
    );
  };

  const fecha = new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(review.fechaCreacion));

  return (
    <article className={styles.contenedor}>
      <Link to={`/detalle/${review.libro.idEdicion}`} onClick={guardarLibro}>
        <img
          className={styles.portada}
          src={review.libro.cover || SinPortada}
          alt={`Portada de ${review.libro.titulo}`}
        />
      </Link>

      <div className={styles.datos}>
        <div className={styles.datosSuperior}>
          <Link
            to={`/detalle/${review.libro.idEdicion}`}
            onClick={guardarLibro}
            className={styles.titulo}
          >
            {review.libro.titulo}
          </Link>
          {tarjetaBorrar && (
            <div className={styles.menu} ref={contenedorRef}>
              <button
                className={styles.botonMenu}
                type="button"
                onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
              >
                <Ellipsis size={20} />
              </button>

              {mostrarDesplegable && (
                <div className={styles.menuDesplegable}>
                  <Link
                    to={`/detalle/${review.libro.idEdicion}/editar`}
                    onClick={() => setMostrarDesplegable(false)}
                  >
                    <Pencil size={20} />
                    <span>Editar</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setMostrarDesplegable(false);
                      setMostrarModal(true);
                    }}
                  >
                    <Trash size={20} />
                    <span>Eliminar </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <Puntuacion
          puntuacion={review.puntuacion}
          soloLectura={true}
          size={15}
        />

        <span className={styles.fecha}>{fecha}</span>

        {review.texto?.trim() && (
          <div
            className={`${styles.texto} ${textoExpandido ? styles.expandido : ""}`}
          >
            <p ref={textoReviewRef}>{review.texto}</p>
            {textoLargo && (
              <button
                type="button"
                onClick={() => setTextoExpandido(!textoExpandido)}
              >
                <span>
                  {textoLargo
                    ? textoExpandido
                      ? "Mostrar menos"
                      : "Mostrar más"
                    : null}
                </span>
              </button>
            )}
          </div>
        )}

        <div className={styles.likes}>
          <Heart
            className={`${styles.corazon} ${review.numeroLikes > 0 ? styles.relleno : ""}`}
            size={15}
            strokeWidth={0}
          />
          <span className={styles.cantidadLikes}>
            {review.numeroLikes} me gusta
          </span>
        </div>
      </div>
      <ModalConfirmacion
        abierto={mostrarModal}
        titulo="Eliminar reseña"
        mensaje="¿Estás seguro de que quieres eliminar esta reseña?"
        onCancelar={() => setMostrarModal(false)}
        onConfirmar={() => eliminarReview(review.id)}
      />
    </article>
  );
}

export default TarjetaReviewUsuario;
