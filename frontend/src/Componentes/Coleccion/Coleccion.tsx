import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useRef, useEffect, useState } from "react";
import { Link } from "react-router";
import SinPortada from "../../assets/SinPortada.jpg";
import { type DetalleLibroDTO, type LibroResumenDTO } from "../../Datos/Tipos";

import styles from "./Coleccion.module.css";

type LibroItem = DetalleLibroDTO | LibroResumenDTO;

type ColeccionProps = {
  titulo: string;
  descripcion?: string;
  libros: LibroItem[];
  anidada?: boolean;
  compacta?: boolean;
  urlDestino: string;
};

function Coleccion({
  titulo,
  descripcion,
  libros,
  anidada = false,
  compacta = false,
  urlDestino,
}: ColeccionProps) {
  const ul = useRef<HTMLUListElement>(null);
  const [anterior, setAnterior] = useState(false);
  const [siguiente, setSiguiente] = useState(false);

  const controlarScroll = useCallback(() => {
    const ui = ul.current;
    if (!ui) return;

    setAnterior(ui.scrollLeft > 4);
    setSiguiente(ui.scrollLeft + ui.clientWidth < ui.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const ui = ul.current;
    if (!ui) return;

    controlarScroll();
    const observer = new ResizeObserver(controlarScroll);
    observer.observe(ui);

    return () => observer.disconnect();
  }, [controlarScroll, libros]);

  const realizarScroll = (direccion: number) => {
    const ui = ul.current;
    if (!ui) return;

    ui.scrollBy({
      left: direccion * ui.clientWidth * 0.85,
      behavior: "smooth",
    });
  };

  if (!libros || libros.length === 0) return null;

  return (
    <section
      className={`${styles.contenedor} ${anidada ? styles.anidada : ""} ${
        compacta ? styles.compacta : ""
      }`}
    >
      <div className={styles.contenido}>
        <header className={styles.encabezado}>
          <div className={styles.informacion}>
            <h2 className={styles.titulo}>{titulo}</h2>
            {descripcion && <p className={styles.descripcion}>{descripcion}</p>}
          </div>

          <Link to={urlDestino} className={styles.enlace}>
            Ver todo
          </Link>
        </header>

        <div className={styles.carrilWrapper}>
          {anterior && (
            <button
              type="button"
              className={`${styles.botonFlotante} ${styles.botonIzquierda}`}
              onClick={() => realizarScroll(-1)}
              aria-label="Desplazar a la izquierda"
            >
              <ChevronLeft size={18} />
            </button>
          )}

          <ul className={styles.lista} ref={ul} onScroll={controlarScroll}>
            {libros.map((libro) => (
              <li key={libro.idObra} className={styles.listaItem}>
                <Link
                  to={`/detalle/${libro.idEdicion}`}
                  onClick={() =>
                    localStorage.setItem(
                      `BookPoint:libro:${libro.idEdicion}`,
                      JSON.stringify(libro),
                    )
                  }
                  className={styles.portadaCard}
                  title={`${libro.titulo}${libro.autor ? ` — ${libro.autor}` : ""}`}
                >
                  <img
                    src={libro.cover ? libro.cover : SinPortada}
                    alt={libro.titulo}
                    loading="lazy"
                  />
                  <div className={styles.portadaOverlay}>
                    <span className={styles.portadaTitulo}>{libro.titulo}</span>
                    {libro.autor && (
                      <span className={styles.portadaAutor}>{libro.autor}</span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {siguiente && (
            <button
              type="button"
              className={`${styles.botonFlotante} ${styles.botonDerecha}`}
              onClick={() => realizarScroll(1)}
              aria-label="Desplazar a la derecha"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Coleccion;
