import { useAuth } from "../../Contexto/AuthContext";

import TarjetaReviewUsuario from "./TarjetaReviewUsuario";
import styles from "./Reviews.module.css";
import BotonFiltroReviews from "../../Componentes/UI/BotonFiltrosReviews";
import { LoaderCircle, Search } from "lucide-react";
import { useParams } from "react-router";

import { useReviews } from "./useReviews";

function Reviews() {
  const contexto = useAuth();

  const { token, usuario } = contexto;

  const { nombreUsuario } = useParams();

  const perfilPropio = Boolean(
    token && usuario?.nombreUsuario === nombreUsuario,
  );

  const {
    reviews,
    cargando,
    cargandoMas,
    filtro,
    filtroBuscar,
    setFiltroBuscar,
    elementoFinalRef,
    cambiarFiltro,
    eliminarReview,
    busquedaAplicada,
  } = useReviews(nombreUsuario, token);

  return (
    <main className={styles.contenedor}>
      <div className={styles.filtros}>
        <div className={styles.busqueda}>
          <Search size={16} />

          <input
            type="search"
            placeholder="Buscar por autor o por título"
            value={filtroBuscar}
            onChange={(event) => {
              setFiltroBuscar(event.target.value);
            }}
          />
        </div>

        <BotonFiltroReviews filtro={filtro} cambiarFiltro={cambiarFiltro} />
      </div>

      <div className={styles.contenido}>
        {cargando ? (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        ) : reviews.length !== 0 ? (
          <div className={styles.lista}>
            {reviews.map((review) => (
              <TarjetaReviewUsuario
                key={review.id}
                review={review}
                eliminarReview={(idreview) => eliminarReview(idreview)}
                tarjetaBorrar={perfilPropio}
              />
            ))}
          </div>
        ) : busquedaAplicada ? (
          <p>No se encontraron resultados para "{busquedaAplicada}"</p>
        ) : (
          <p>
            {perfilPropio
              ? "Todavía no has escrito ninguna reseña."
              : `${nombreUsuario} todavía no ha escrito ninguna reseña.`}
          </p>
        )}
      </div>

      <div ref={elementoFinalRef}>
        {cargandoMas && (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        )}
      </div>
    </main>
  );
}

export default Reviews;
