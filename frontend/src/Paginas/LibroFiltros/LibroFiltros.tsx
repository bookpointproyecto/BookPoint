import styles from "./LibroFiltros.module.css";
import {
  estadosLibro,
  type DetalleLibroDTO,
  type EstadoLibro,
  type FiltroEstado,
} from "../../Datos/Tipos";
import { useAuth } from "../../Contexto/AuthContext";
import TarjetaLibroEstado from "../../Componentes/Tarjetas/TarjetaLibroEstado";
import { useParams, useSearchParams } from "react-router";
import BotonFiltros from "../../Componentes/UI/BotonFiltrosLibro";
import { Search, LoaderCircle } from "lucide-react";
import { useLibroFiltros } from "./useLibroFiltros";
function LibroFiltros() {
  const [searchParams] = useSearchParams();

  const estado = searchParams.get("estado") as FiltroEstado;

  const { nombreUsuario } = useParams();

  const contexto = useAuth();

  const { token, usuario } = contexto;

  const {
    libros,
    setLibros,
    cargando,
    cargandoMas,
    filtros,
    filtroBuscar,
    setFiltroBuscar,
    busquedaAplicada,
    elementoFinalRef,
    cambiarFiltro,
  } = useLibroFiltros(nombreUsuario, estado, token);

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

  const perfilPropio = Boolean(
    token && usuario?.nombreUsuario === nombreUsuario,
  );
  return (
    <main className={styles.contenedor}>
      <div className={styles.filtrosLibros}>
        <ul className={styles.listaEstados}>
          {estadosLibro.map((estado) => (
            <li key={estado}>
              <button
                className={`${styles.opcionEstado} ${filtros.estado === estado ? styles.activo : ""}`}
                type="button"
                onClick={() => {
                  cambiarFiltro({ ...filtros, estado: estado });
                }}
              >
                {estado}
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.filtrosSecundarios}>
          <div className={styles.barraBusqueda}>
            <Search size={20} />

            <input
              type="search"
              placeholder="Buscar por autor o por título"
              value={filtroBuscar}
              onChange={(event) => {
                setFiltroBuscar(event.target.value);
              }}
            />
          </div>
          <BotonFiltros filtros={filtros} cambiarFiltro={cambiarFiltro} />
        </div>
      </div>

      <div className={styles.contenedorLibros}>
        {cargando ? (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        ) : libros.length !== 0 ? (
          <ul className={styles.listaLibros}>
            {libros.map((libro) => (
              <li key={libro.idObra}>
                <TarjetaLibroEstado
                  libro={libro}
                  tarjetaBorrar={false}
                  actualizarEstadoLibro={(estado) =>
                    actualizarEstadoLibro(libro, estado)
                  }
                />
              </li>
            ))}
          </ul>
        ) : busquedaAplicada ? (
          <p>No se encontraron resultados para "{busquedaAplicada}"</p>
        ) : (
          <p>
            {perfilPropio
              ? "Todavía no tienes ningún libro en esta categoría."
              : `${nombreUsuario} todavía no tiene ningún libro en esta categoría.`}
          </p>
        )}
      </div>

      <div ref={elementoFinalRef}>
        {cargandoMas && (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        )}
      </div>
    </main>
  );
}

export default LibroFiltros;
