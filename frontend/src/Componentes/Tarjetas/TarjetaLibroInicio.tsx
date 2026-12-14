import { Link } from "react-router";
import { type LibroResumenDTO } from "../../Datos/Tipos";
import SinPortada from "../../assets/SinPortada.jpg";
import styles from "./TarjetaLibroInicio.module.css";

function TarjetaLibroInicio({ libro }: { libro: LibroResumenDTO }) {
  return (
    <div className={styles.tarjeta}>
      <Link to={`detalle/${libro.idEdicion}`} className={styles.portada}>
        <img
          src={libro.cover ? libro.cover : SinPortada}
          alt={`Portada de ${libro.titulo}`}
        />
      </Link>

      <div className={styles.contenido}>
        <Link to={`detalle/${libro.idEdicion}`} className={styles.titulo}>
          {libro.titulo}
        </Link>

        <span className={styles.autor}>{libro.autor}</span>
      </div>
    </div>
  );
}

export default TarjetaLibroInicio;
