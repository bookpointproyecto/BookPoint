import { useAuth } from "../../Contexto/AuthContext";
import TarjetaListas from "../../Componentes/Tarjetas/TarjetaListas";
import { Search, Plus, LoaderCircle } from "lucide-react";
import { Link, useParams } from "react-router";
import { useListas } from "./useListas";
import styles from "./Listas.module.css";

function Listas() {
  const { nombreUsuario } = useParams();

  const contexto = useAuth();

  const { token, usuario } = contexto;

  const {
    listas,
    cargandoListas,
    cargandoMas,
    filtroBuscar,
    setFiltroBuscar,
    busquedaAplicada,
    elementoFinalRef,
  } = useListas(nombreUsuario);

  const esPropietario =
    Boolean(token) &&
    Boolean(usuario?.nombreUsuario) &&
    usuario?.nombreUsuario.toLowerCase() === nombreUsuario?.toLowerCase();

  return (
    <main className={styles.contenedor}>
      <div className={styles.cabecera}>
        <div className={styles.busqueda}>
          <Search size={16} />
          <input
            type="search"
            placeholder="Buscar lista..."
            value={filtroBuscar}
            onChange={(event) => setFiltroBuscar(event.target.value)}
          />
        </div>

        {esPropietario && (
          <Link to="../FormularioLista" className={styles.botonCrearLista}>
            <Plus size={16} />
            <span>Crear lista</span>
          </Link>
        )}
      </div>

      {cargandoListas ? (
        <LoaderCircle size={40} className={styles.iconoCarga} />
      ) : listas.length !== 0 ? (
        listas.map((lista) => (
          <div className={styles.seccionLista} key={lista.id}>
            <div className={styles.encabezadoLista}>
              <div className={styles.informacionLista}>
                <h2>{lista.nombre}</h2>
                <span>
                  {lista.libros.length}{" "}
                  {lista.libros.length === 1 ? "libro" : "libros"}
                </span>
              </div>

              <Link to={`${lista.id}`} className={styles.enlaceVerTodo}>
                Ver todo
              </Link>
            </div>

            <TarjetaListas libros={lista.libros} />
          </div>
        ))
      ) : busquedaAplicada ? (
        <p>No se encontraron resultados para "{busquedaAplicada}"</p>
      ) : (
        <p>
          {esPropietario
            ? "Todavía no has creado ninguna lista."
            : `${nombreUsuario} todavía no ha creado ninguna lista.`}
        </p>
      )}

      <div ref={elementoFinalRef}>
        {cargandoMas && (
          <LoaderCircle size={40} className={styles.iconoCarga} />
        )}
      </div>
    </main>
  );
}

export default Listas;
