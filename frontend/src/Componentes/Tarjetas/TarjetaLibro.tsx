import { Link } from "react-router";
import { type LibroResumenDTO } from "../../Datos/Tipos";
import SinPortada from "../../assets/SinPortada.jpg";
import styles from "./TarjetaLibro.module.css";

export function PortadaLibro({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={styles.marcoPortada}>
      <img className={styles.imagenPortada} src={src} alt={alt} />
    </div>
  );
}

export function TarjetaLibro({
  libro,
  variante = "inicio",
}: {
  libro: LibroResumenDTO;
  variante?: "inicio" | "explorar";
}) {
  return (
    <Link
      to={`/detalle/${libro.idEdicion}`}
      onClick={() => {
        localStorage.setItem(
          `BookPoint:libro:${libro.idEdicion}`,
          JSON.stringify(libro),
        );
      }}
      className={
        variante === "explorar"
          ? `${styles.tarjeta} ${styles.tarjetaExplorar}`
          : styles.tarjeta
      }
    >
      <PortadaLibro
        src={libro.cover ? libro.cover : SinPortada}
        alt={`Portada de ${libro.titulo}`}
      />
      <div className={styles.informacion}>
        <h3 className={styles.titulo}>{libro.titulo}</h3>
        <p className={styles.autor}>{libro.autor}</p>
      </div>
    </Link>
  );
}
