import {
  Bookmark,
  ChevronRight,
  Compass,
  FolderHeart,
  Heart,
  Star,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import SinPortada from "../../assets/SinPortada.jpg";
import { useColeccionesInicio } from "./useColeccionesInicio";
import styles from "./Inicio.module.css";
import { useReviewsPopulares } from "../../Hooks/useReviewsPopulares";
import { useUsuariosPopulares } from "./useUsuariosPopulares";
import Puntuacion from "../../Componentes/UI/Puntuacion";

type Caracteristica = {
  icono: ReactNode;
  texto: string;
};

function Inicio() {
  const { masPopulares, mejorValorados, masLeidos } = useColeccionesInicio();

  const { reviews: reviewsPopulares } = useReviewsPopulares(0, 6);

  const { usuariosPopulares } = useUsuariosPopulares();

  const seisDestacados = masPopulares.slice(0, 6);

  const tiraCompacta = masLeidos.slice(0, 12);

  const topValorados = mejorValorados.slice(0, 5);

  const caracteristicas: Caracteristica[] = [
    {
      icono: <Bookmark size={24} />,
      texto:
        "Registra cada libro que lees, estás leyendo o quieres añadir a tu lista de pendientes.",
    },
    {
      icono: <Heart size={24} />,
      texto:
        "Marca tus historias favoritas y ten siempre a mano los libros que más te han marcado.",
    },
    {
      icono: <Star size={24} />,
      texto:
        "Puntúa con estrellas y escribe reseñas para compartir tus impresiones con otros lectores.",
    },
    {
      icono: <FolderHeart size={24} />,
      texto:
        "Crea listas personalizadas por temática, sagas o recomendaciones a tu medida.",
    },
    {
      icono: <Compass size={24} />,
      texto:
        "Explora el catálogo filtrando por géneros y ordenando según lo que busques.",
    },
    {
      icono: <Users size={24} />,
      texto:
        "Sigue a otros usuarios y descubre qué están leyendo en tu actividad diaria.",
    },
  ];

  return (
    <div className={styles.contenedor}>
      <div className={styles.contenedorImagen}>
        <img src="/portadas-hero2.png" alt="Libros apilados" />
      </div>

      <section className={styles.hero}>
        <div className={styles.heroTitulo}>
          <h1>
            Todos tus libros, <span>en un solo lugar</span>
          </h1>
          <p>
            Encuentra nuevos libros, comparte tus opiniones, organiza tu
            biblioteca personal y crea colecciones a tu manera
          </p>
          <Link to="/registro" className={styles.botonPrimario}>
            <span>Crea una cuenta</span>
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      <main className={styles.cuerpoPrincipal}>
        {seisDestacados.length > 0 && (
          <section className={styles.seccionDestacados}>
            <div className={styles.cabeceraBarra}>
              <h2>Los libros más populares</h2>
              <Link to="/colecciones/masPopulares">Ver todos</Link>
            </div>

            <div className={styles.gridSeisGrandes}>
              {seisDestacados.map((libro) => (
                <Link
                  key={libro.idObra}
                  to={`/detalle/${libro.idEdicion}`}
                  onClick={() =>
                    localStorage.setItem(
                      `BookPoint:libro:${libro.idEdicion}`,
                      JSON.stringify(libro),
                    )
                  }
                  className={styles.portadaGrande}
                  title={`${libro.titulo} — ${libro.autor}`}
                >
                  <img
                    src={libro.cover ? libro.cover : SinPortada}
                    alt={libro.titulo}
                  />
                  <div className={styles.portadaOverlay}>
                    <span>{libro.titulo}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className={styles.seccionCaracteristicas}>
          <div className={styles.cabeceraBarra}>
            <h2>En tu biblioteca podrás...</h2>
          </div>

          <div className={styles.gridInicio}>
            {caracteristicas.map((item, index) => (
              <div key={index} className={styles.cardInicio}>
                <div className={styles.iconoInicio}>{item.icono}</div>
                <p>{item.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {tiraCompacta.length > 0 && (
          <section className={styles.seccionTira}>
            <div className={styles.cabeceraBarra}>
              <h2>Más leídos por la comunidad</h2>
              <Link to="/colecciones/masLeidos">Ver todos</Link>
            </div>

            <div className={styles.tiraPequenas}>
              {tiraCompacta.map((libro) => (
                <Link
                  key={libro.idObra}
                  to={`/detalle/${libro.idEdicion}`}
                  onClick={() =>
                    localStorage.setItem(
                      `BookPoint:libro:${libro.idEdicion}`,
                      JSON.stringify(libro),
                    )
                  }
                  className={styles.portadaMini}
                  title={`${libro.titulo} (${libro.autor})`}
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

        <section className={styles.seccionComunidad}>
          <div>
            <div className={styles.cabeceraBarra}>
              <h2>Reseñas populares</h2>
              <Link to="/reviews/populares">Ver todos</Link>
            </div>

            <div className={styles.listaReviews}>
              {reviewsPopulares?.map((review) => (
                <article key={review.idReview} className={styles.itemReview}>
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
                    className={styles.reviewCover}
                  >
                    <img
                      src={review.coverLibro ? review.coverLibro : SinPortada}
                      alt={review.tituloLibro}
                    />
                  </Link>

                  <div className={styles.reviewInfo}>
                    <div className={styles.reviewCabecera}>
                      <Link
                        to={`/detalle/${review.idEdicion}`}
                        className={styles.reviewLibroTitulo}
                      >
                        {review.tituloLibro}
                      </Link>
                      {review.fechaPublicacion && (
                        <span className={styles.reviewAutor}>
                          {review.fechaPublicacion.slice(0, 4)}
                        </span>
                      )}
                    </div>

                    <div className={styles.reviewUsuario}>
                      <Link
                        to={`/biblioteca/${encodeURIComponent(review.nombreUsuario)}/libros`}
                        className={styles.usuarioLink}
                      >
                        <img
                          src={
                            review.imagenPerfil
                              ? review.imagenPerfil
                              : "/UsuarioIcono.png"
                          }
                          alt={review.nombreUsuario}
                          className={styles.avatarMiniImg}
                        />
                        <strong>{review.nombreUsuario}</strong>
                      </Link>

                      <Puntuacion
                        puntuacion={review.puntuacion}
                        soloLectura={true}
                        size={14}
                      />
                    </div>

                    <p className={styles.reviewTexto}>{review.texto}</p>

                    <div className={styles.reviewLikes}>
                      <Heart size={13} />
                      <span>
                        {review.totalLikes}{" "}
                        {review.totalLikes === 1 ? "me gusta" : "me gusta"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className={styles.columnaLateral}>
            <div className={styles.bloqueLateral}>
              <div className={styles.cabeceraBarra}>
                <h2>Lectores populares</h2>
                <Link to="/usuarios/populares">Ver todos</Link>
              </div>

              <div className={styles.listaLectores}>
                {usuariosPopulares?.map((lector) => (
                  <Link
                    key={lector.nombreUsuario}
                    to={`/biblioteca/${encodeURIComponent(lector.nombreUsuario)}/libros`}
                    className={styles.itemLector}
                  >
                    <img
                      src={
                        lector.imagenPerfil
                          ? lector.imagenPerfil
                          : "/UsuarioIcono.png"
                      }
                      alt={lector.nombreUsuario}
                      className={styles.avatarLectorImg}
                    />
                    <div className={styles.infoLector}>
                      <strong>{lector.nombreUsuario}</strong>
                      <span>
                        {lector.totalLibros}{" "}
                        {lector.totalLibros === 1 ? "libro" : "libros"} ·{" "}
                        {lector.totalReviews}{" "}
                        {lector.totalReviews === 1 ? "reseña" : "reseñas"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.bloqueLateral}>
              <div className={styles.cabeceraBarra}>
                <h2>Mejor valorados</h2>
                <Link to="/colecciones/masValorados">Ver todos</Link>
              </div>

              <div className={styles.listaTop}>
                {topValorados.map((libro) => (
                  <Link
                    key={libro.idObra}
                    to={`/detalle/${libro.idEdicion}`}
                    onClick={() =>
                      localStorage.setItem(
                        `BookPoint:libro:${libro.idEdicion}`,
                        JSON.stringify(libro),
                      )
                    }
                    className={styles.itemTop}
                  >
                    <img
                      src={libro.cover ? libro.cover : SinPortada}
                      alt={libro.titulo}
                      className={styles.portadaTop}
                    />
                    <div className={styles.infoTop}>
                      <strong>{libro.titulo}</strong>
                      <span>{libro.autor}</span>
                      <div className={styles.notaTop}>
                        ★ {(libro.puntuacion ?? 0).toFixed(1)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default Inicio;
