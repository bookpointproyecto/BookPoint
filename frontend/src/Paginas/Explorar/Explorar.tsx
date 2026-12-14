import { LoaderCircle, Search } from "lucide-react";
import SeccionGeneros from "../Explorar/SeccionGeneros";
import PanelOrdenacion from "./PanelOrdenacion";
import TablaResultados from "./TablaResultados";
import { generos } from "../../Datos/Datos";

import styles from "./Explorar.module.css";
import { useExplorar } from "../Explorar/useExplorar";

function Explorar() {
  const {
    libros,
    filtros,
    cargando,
    cargarMas,
    busqueda,
    setBusqueda,
    error,
    elementoFinalRef,
    cambiarGenero,
    cambiarOrden,
  } = useExplorar();

  const nombreGeneroSeleccionado = filtros.genero
    ? (generos.find((g) => g.subjectKey === filtros.genero)?.nombre ??
      filtros.genero)
    : null;

  return (
    <main className={styles.contenedor}>
      <div className={styles.busqueda}>
        <Search size={16} />
        <input
          type="search"
          placeholder="Buscar libros por título..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <SeccionGeneros filtros={filtros} cambiarGenero={cambiarGenero} />

      {error ? (
        <p className={styles.error}>{error}</p>
      ) : (
        <section className={styles.resultados}>
          <div className={styles.cabeceraBarra}>
            <h2>
              {busqueda
                ? `Resultados para "${busqueda}"`
                : nombreGeneroSeleccionado
                  ? `Libros de ${nombreGeneroSeleccionado}`
                  : "Catálogo completo"}
            </h2>

            <PanelOrdenacion filtros={filtros} cambiarOrden={cambiarOrden} />
          </div>

          <TablaResultados libros={libros} cargando={cargando} />

          <div ref={elementoFinalRef}>
            {cargarMas && (
              <LoaderCircle size={54} className={styles.iconoCarga} />
            )}
          </div>
        </section>
      )}
    </main>
  );
}

export default Explorar;
