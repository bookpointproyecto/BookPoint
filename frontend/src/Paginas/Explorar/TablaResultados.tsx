import { TarjetaLibro } from "../../Componentes/Tarjetas/TarjetaLibro";
import { type LibroResumenDTO } from "../../Datos/Tipos";
import styles from "./TablaResultados.module.css";
import { LoaderCircle } from "lucide-react";

function TablaResultados({
  libros,
  cargando,
}: {
  libros: LibroResumenDTO[];
  cargando: boolean;
}) {
  if (libros.length === 0 && !cargando) {
    return <p className={styles.vacio}>No se han encontrado libros.</p>;
  }

  return cargando ? (
    <LoaderCircle className={styles.iconoCarga} size={54} />
  ) : (
    <ul className={styles.resultadosLibros}>
      {libros.map((libro) => {
        return (
          <li key={libro.idObra}>
            <TarjetaLibro libro={libro} variante="explorar" />
          </li>
        );
      })}
    </ul>
  );
}

export default TablaResultados;
