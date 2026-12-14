import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Heart, LoaderCircle } from "lucide-react";
import styles from "./ReviewsPopulares.module.css";
import SinPortada from "../../assets/SinPortada.jpg";
import { useAuth } from "../../Contexto/AuthContext";
import { useReviewsPopularesPaginadas } from "./useReviewsPopularesPaginadas";
import Puntuacion from "../../Componentes/UI/Puntuacion";
import { type ReviewPopular } from "../../Datos/Tipos";

function ItemReviewPopular({
  review,
  posicion,
}: {
  review: ReviewPopular;
  posicion: number;
}) {
  const textoRef = useRef<HTMLParagraphElement>(null);
  const [textoLargo, setTextoLargo] = useState(false);
  const [textoExpandido, setTextoExpandido] = useState(false);

  useEffect(() => {
    if (textoExpandido) return;
    const elemento = textoRef.current;
    if (elemento) {
      setTextoLargo(elemento.scrollHeight > elemento.clientHeight);
    }
  }, [textoExpandido, review.texto]);

  return (
    <li className={styles.itemReview}>
      <span className={styles.posicionReview}>{posicion}</span>

      <article className={styles.tarjetaReview}>
        <Link
          to={`/detalle/${review.idEdicion}`}
          onClick={() =>
            localStorage.setItem(
              `BookPoint:libro:${review.idEdicion}`,
              JSON.stringify({
                idObra: review.idObra,
                idEdicion: review.idEdicion,
                titulo: review.tituloLibro,
                cover: review.coverLibro,
                fechaPublicacion: review.fechaPublicacion,
              }),
            )
          }
          className={styles.portadaLink}
        >
          <img src={review.coverLibro || SinPortada} alt={review.tituloLibro} />
        </Link>

        <div className={styles.infoReview}>
          <div className={styles.cabeceraLibro}>
            <Link
              to={`/detalle/${review.idEdicion}`}
              className={styles.tituloLibro}
            >
              {review.tituloLibro}
            </Link>
            {review.fechaPublicacion && (
              <span className={styles.anioLibro}>
                {review.fechaPublicacion.slice(0, 4)}
              </span>
            )}
          </div>

          <div className={styles.usuarioFila}>
            <Link
              to={`/biblioteca/${encodeURIComponent(
                review.nombreUsuario,
              )}/libros`}
              className={styles.usuarioLink}
            >
              <img
                src={review.imagenPerfil || "/UsuarioIcono.png"}
                alt={review.nombreUsuario}
                className={styles.avatar}
              />
              <strong>{review.nombreUsuario}</strong>
            </Link>

            <Puntuacion
              puntuacion={review.puntuacion}
              soloLectura={true}
              size={15}
            />
          </div>

          <p
            ref={textoRef}
            className={`${styles.textoReview} ${
              textoExpandido ? styles.expandido : ""
            }`}
          >
            {review.texto}
          </p>

          {textoLargo && (
            <button
              type="button"
              className={styles.botonExpandir}
              onClick={() => setTextoExpandido((prev) => !prev)}
            >
              {textoExpandido ? "Mostrar menos" : "Mostrar más"}
            </button>
          )}

          <div className={styles.likes}>
            <Heart size={15} className={styles.corazon} strokeWidth={0} />
            <span>{review.totalLikes} me gusta</span>
          </div>
        </div>
      </article>
    </li>
  );
}

function ReviewsPopulares() {
  const { token } = useAuth();

  const {
    reviews,
    cargando,
    cargandoMas,
    filtro,
    error,
    elementoFinalRef,
    cambiarFiltro,
  } = useReviewsPopularesPaginadas(token);

  return (
    <main className={styles.contenedor}>
      <header className={styles.cabecera}>
        <h2>Reseñas más populares</h2>
        <p>
          Las reseñas que más me gusta han recibido por parte de la comunidad.
        </p>
      </header>

      <div className={styles.filtros}>
        <ul className={styles.menuFiltros}>
          <li className={styles.itemFiltro}>
            <button
              type="button"
              className={`${styles.botonPeriodo} ${
                filtro === "Ultimo mes" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("Ultimo mes")}
            >
              <span>Último mes</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              type="button"
              className={`${styles.botonPeriodo} ${
                filtro === "3 meses" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("3 meses")}
            >
              <span>3 meses</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              type="button"
              className={`${styles.botonPeriodo} ${
                filtro === "1 año" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("1 año")}
            >
              <span>1 año</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              type="button"
              className={`${styles.botonPeriodo} ${
                filtro === "Desde siempre" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("Desde siempre")}
            >
              <span>Desde siempre</span>
            </button>
          </li>
        </ul>
      </div>

      {error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className={styles.contenedorReviews}>
            {reviews.length > 0 ? (
              <ul className={styles.listaReviews}>
                {reviews.map((review, index) => (
                  <ItemReviewPopular
                    key={review.idReview}
                    review={review}
                    posicion={index + 1}
                  />
                ))}
              </ul>
            ) : cargando ? (
              <LoaderCircle size={54} className={styles.cargandoMas} />
            ) : (
              <p>No hay reseñas en esta categoría</p>
            )}
          </div>

          <div ref={elementoFinalRef}>
            {cargandoMas && (
              <LoaderCircle size={54} className={styles.cargandoMas} />
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default ReviewsPopulares;
