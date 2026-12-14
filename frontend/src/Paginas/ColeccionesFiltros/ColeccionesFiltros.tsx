import styles from "./ColeccionesFiltros.module.css";
import { type DetalleLibroDTO, type EstadoLibro } from "../../Datos/Tipos";
import { useAuth } from "../../Contexto/AuthContext";
import TarjetaLibroEstado from "../../Componentes/Tarjetas/TarjetaLibroEstado";
import { useParams } from "react-router";
import { LoaderCircle } from "lucide-react";
import { useColeccionPaginada } from "./useColeccionPaginada";

function ColeccionesInicioCompletas() {
  const { tipo } = useParams();

  const contexto = useAuth();

  const { token } = contexto;

  const {
    libros,
    setLibros,
    cargando,
    cargandoMas,
    filtro,
    error,
    elementoFinalRef,
    cambiarFiltro,
  } = useColeccionPaginada(tipo, token);

  const actualizarEstadoLibro = (
    libro: DetalleLibroDTO,
    estado: EstadoLibro | null,
  ) => {
    setLibros((libros) =>
      libros.map((li) =>
        li.idObra === libro.idObra ? { ...li, estado: estado } : li,
      ),
    );
  };

  return (
    <main className={styles.contenedor}>
      <header className={styles.cabecera}>
        <h2>
          {tipo === "masPopulares"
            ? "Libros más populares"
            : tipo === "masLeidos"
              ? "Libros más leídos"
              : "Libros mejor valorados"}
        </h2>

        <p>
          {tipo === "masPopulares"
            ? "Los libros que más lectores han añadido a sus bibliotecas."
            : tipo === "masLeidos"
              ? "Los libros que más lectores han marcado como terminados."
              : "Los libros que han recibido las mejores puntuaciones de la comunidad."}
        </p>
      </header>

      <div className={styles.filtros}>
        <ul className={styles.menuFiltros}>
          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${filtro === "Ultimo mes" ? styles.seleccionado : ""}`}
              onClick={() => cambiarFiltro("Ultimo mes")}
            >
              <span>Último mes</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${filtro === "3 meses" ? styles.seleccionado : ""}`}
              onClick={() => cambiarFiltro("3 meses")}
            >
              <span>3 meses</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${filtro === "1 año" ? styles.seleccionado : ""}`}
              onClick={() => cambiarFiltro("1 año")}
            >
              <span>1 año</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${filtro === "Desde siempre" ? styles.seleccionado : ""}`}
              onClick={() => cambiarFiltro("Desde siempre")}
            >
              <span>Desde siempre</span>
            </button>
          </li>
        </ul>
      </div>

      {error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className={styles.contenedorLibros}>
            {libros.length > 0 ? (
              <ul className={styles.listaLibros}>
                {libros.map((libro, index) => (
                  <li key={libro.idObra} className={styles.itemLibro}>
                    <span className={styles.posicionLibro}>{index + 1}</span>
                    <div className={styles.tarjetaLibro}>
                      <TarjetaLibroEstado
                        libro={libro}
                        tarjetaBorrar={false}
                        mostrarIncorporacion={false}
                        actualizarEstadoLibro={(estado) =>
                          actualizarEstadoLibro(libro, estado)
                        }
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : cargando ? (
              <LoaderCircle size={54} className={styles.cargandoMas} />
            ) : (
              <p>No hay libros en esta categoría</p>
            )}
          </div>

          <div ref={elementoFinalRef}>
            {cargandoMas && (
              <LoaderCircle size={54} className={styles.cargandoMas} />
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default ColeccionesInicioCompletas;
