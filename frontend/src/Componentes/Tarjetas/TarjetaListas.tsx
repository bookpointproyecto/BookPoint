import { Link } from "react-router";
import { type LibroResumenDTO } from "../../Datos/Tipos";
import SinPortada from "../../assets/SinPortada.jpg";
import styles from "./TarjetaListas.module.css";

function TarjetaListas({ libros }: { libros: LibroResumenDTO[] }) {
  const posiciones = Array.from(
    { length: 5 },
    (_, indice) => libros[indice] ?? null,
  );

  return (
    <div className={styles.tarjeta}>
      {posiciones.map((libro, indice) =>
        libro ? (
          <Link
            key={libro.idEdicion ?? indice}
            to={`/detalle/${libro.idEdicion}`}
            onClick={() =>
              localStorage.setItem(
                `BookPoint:libro:${libro.idEdicion}`,
                JSON.stringify(libro),
              )
            }
            className={styles.portadaItem}
            title={libro.titulo}
          >
            <img src={libro.cover || SinPortada} alt={libro.titulo} />
          </Link>
        ) : (
          <div
            key={indice}
            className={`${styles.portadaItem} ${styles.portadaVacia}`}
          />
        ),
      )}
    </div>
  );
}

export default TarjetaListas;
