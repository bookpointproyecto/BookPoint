import { generos } from "../../Datos/Datos";
import styles from "./SeccionGenerosPrueba.module.css";

export type FiltrosLibros = {
  genero: string | null;
  orden: "rating" | "new" | "old" | "title";
  pagina: number;
};

type SeccionGenerosProps = {
  filtros: FiltrosLibros;
  cambiarGenero: (subjectKey: string | null) => void;
};

function SeccionGenerosPrueba({ filtros, cambiarGenero }: SeccionGenerosProps) {
  return (
    <div className={styles.contenedor}>
      <ul className={styles.lista}>
        {generos.map((genero) => {
          const activo = filtros.genero === genero.subjectKey;

          return (
            <li key={genero.nombre}>
              <button
                type="button"
                onClick={() => cambiarGenero(genero.subjectKey)}
                className={activo ? styles.botonActivo : styles.boton}
              >
                {genero.nombre}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default SeccionGenerosPrueba;
