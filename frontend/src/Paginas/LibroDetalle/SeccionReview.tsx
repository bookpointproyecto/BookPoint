import styles from "./SeccionReview.module.css";
import { useEffect, useState, useRef } from "react";
import { useAuth } from "../../Contexto/AuthContext";
import {
  type DetalleLibroDTO,
  type FiltrosReviews,
  type ReviewDTO,
} from "../../Datos/Tipos";
import { LoaderCircle } from "lucide-react";
import TarjetaReview from "./TarjetaReview";
import FormularioReview from "./FormularioReview";
import BotonFiltroReviews from "../../Componentes/UI/BotonFiltrosReviews";
import { recuperarReviewsLibro } from "../../Servicios/ReviewApi";

function SeccionReview({
  libro,
  editarInicial,
}: {
  libro: DetalleLibroDTO;
  editarInicial: boolean;
}) {
  const contexto = useAuth();

  const { token } = contexto;

  const [reviews, setReviews] = useState<ReviewDTO[]>([]);
  const [miReview, setMiReview] = useState<ReviewDTO | null>(null);

  const [editar, setEditar] = useState<boolean>(editarInicial);

  const reviewsConTexto = reviews.filter((review) => review.texto?.trim());

  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ultimaPagina, setUltimaPagina] = useState<boolean>(true);
  const [cargandoReviews, setCargandoReviews] = useState<boolean>(true);
  const [cargandoMas, setCargandoMas] = useState<boolean>(false);

  const [filtro, setFiltro] = useState<FiltrosReviews>("Más recientes");

  const elementoFinalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elemento = elementoFinalRef.current;
    if (!elemento) return;

    if (!elemento || cargandoReviews || cargandoMas || ultimaPagina) {
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        const entrada = entradas[0];

        if (entrada.isIntersecting) {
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
  }, [cargandoReviews, cargandoMas, ultimaPagina]);

  useEffect(() => {
    const controller = new AbortController();

    const recuperarReviews = async (idObra: string) => {
      try {
        const parametros = new URLSearchParams({
          pageNumber: String(paginaActual),
          pageSize: "25",
          sortField: filtro,
        });

        if (paginaActual === 0) {
          setCargandoReviews(true);
        } else {
          setCargandoMas(true);
        }

        const datos = await recuperarReviewsLibro(
          idObra,
          parametros,
          token,
          controller.signal,
        );

        if (paginaActual !== 0) {
          await new Promise<void>((resolve) => setTimeout(resolve, 500));
        }

        if (controller.signal.aborted) return;

        setReviews((reviews) =>
          paginaActual === 0
            ? datos.contenido
            : [...reviews, ...datos.contenido],
        );
        setMiReview(datos.miReview);
        setUltimaPagina(datos.ultimaPagina);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
      } finally {
        if (!controller.signal.aborted) {
          if (paginaActual === 0) {
            setCargandoReviews(false);
          } else {
            setCargandoMas(false);
          }
        }
      }
    };
    recuperarReviews(libro.idObra);
  }, [filtro, libro.idObra, paginaActual, token]);

  const actualizarLikeReview = (idReview: number, usuarioLike: boolean) => {
    setReviews((anteriores) =>
      anteriores.map((review) =>
        review.id === idReview
          ? {
              ...review,
              usuarioLike,
              numeroLikes: review.numeroLikes + (usuarioLike ? 1 : -1),
            }
          : review,
      ),
    );
  };

  function cambiarFiltro(nuevoFiltro: FiltrosReviews) {
    if (nuevoFiltro === filtro) return;

    setPaginaActual(0);
    setFiltro(nuevoFiltro);
  }

  return (
    <section className={styles.contenedor}>
      <div className={styles.cabeceraBarra}>
        <h2>Reseñas</h2>
        <BotonFiltroReviews filtro={filtro} cambiarFiltro={cambiarFiltro} />
      </div>

      {(!miReview || editar) && (
        <FormularioReview
          libro={libro}
          editarReview={setEditar}
          miReview={miReview}
          modificarMiReview={(review) => setMiReview(review)}
        />
      )}
      <ul className={styles.listaReviews}>
        {miReview && !editar && (
          <li key={miReview.id}>
            <TarjetaReview
              review={miReview}
              actualizarLikeReview={actualizarLikeReview}
              miReview
              editarReview={setEditar}
              eliminarMiReview={() => setMiReview(null)}
            />
          </li>
        )}
        {reviewsConTexto.map((review) => {
          return (
            <li key={review.id}>
              <TarjetaReview
                review={review}
                actualizarLikeReview={actualizarLikeReview}
              />
            </li>
          );
        })}
      </ul>

      <div ref={elementoFinalRef}>
        {cargandoMas && (
          <LoaderCircle size={54} className={styles.indicadorCarga} />
        )}
      </div>
    </section>
  );
}

export default SeccionReview;
