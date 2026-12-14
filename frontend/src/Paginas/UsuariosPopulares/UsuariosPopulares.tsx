import { Link } from "react-router";
import { LoaderCircle } from "lucide-react";
import styles from "./UsuariosPopulares.module.css";
import { useAuth } from "../../Contexto/AuthContext";
import { useUsuariosPopularesPaginados } from "./useUsuariosPopularesPaginados";

function UsuariosPopulares() {
  const { token } = useAuth();

  const {
    usuarios,
    cargando,
    cargandoMas,
    filtro,
    error,
    elementoFinalRef,
    cambiarFiltro,
  } = useUsuariosPopularesPaginados(token);

  return (
    <main className={styles.contenedor}>
      <header className={styles.cabecera}>
        <h2>Usuarios más populares</h2>
        <p>Los usuarios más activos y seguidos de la comunidad.</p>
      </header>

      <div className={styles.filtros}>
        <ul className={styles.menuFiltros}>
          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${
                filtro === "Ultimo mes" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("Ultimo mes")}
            >
              <span>Último mes</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${
                filtro === "3 meses" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("3 meses")}
            >
              <span>3 meses</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${
                filtro === "1 año" ? styles.seleccionado : ""
              }`}
              onClick={() => cambiarFiltro("1 año")}
            >
              <span>1 año</span>
            </button>
          </li>

          <li className={styles.itemFiltro}>
            <button
              className={`${styles.botonPeriodo} ${
                filtro === "Desde siempre" ? styles.seleccionado : ""
              }`}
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
          <div className={styles.contenedorUsuarios}>
            {usuarios.length > 0 ? (
              <ul className={styles.listaUsuarios}>
                {usuarios.map((usuario, index) => (
                  <li key={usuario.nombreUsuario} className={styles.itemLector}>
                    <span className={styles.posicionLector}>{index + 1}</span>

                    <Link
                      to={`/biblioteca/${encodeURIComponent(
                        usuario.nombreUsuario,
                      )}/libros`}
                      className={styles.tarjetaLector}
                    >
                      <img
                        src={usuario.imagenPerfil || "/UsuarioIcono.png"}
                        alt={`Foto de perfil de ${usuario.nombreUsuario}`}
                        className={styles.avatar}
                      />

                      <div className={styles.informacion}>
                        <span className={styles.nombre}>
                          {usuario.nombre || usuario.nombreUsuario}
                        </span>
                        <span className={styles.nombreUsuario}>
                          @{usuario.nombreUsuario}
                        </span>
                      </div>

                      <div className={styles.estadisticas}>
                        <div className={styles.datoEstadistica}>
                          <strong>{usuario.totalSeguidores ?? 0}</strong>
                          <span>
                            {(usuario.totalSeguidores ?? 0) === 1
                              ? "seguidor"
                              : "seguidores"}
                          </span>
                        </div>

                        <div className={styles.datoEstadistica}>
                          <strong>{usuario.totalLibros}</strong>
                          <span>
                            {usuario.totalLibros === 1 ? "libro" : "libros"}
                          </span>
                        </div>

                        <div className={styles.datoEstadistica}>
                          <strong>{usuario.totalReviews}</strong>
                          <span>
                            {usuario.totalReviews === 1 ? "reseña" : "reseñas"}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : cargando ? (
              <LoaderCircle size={54} className={styles.cargandoMas} />
            ) : (
              <p>No hay usuarios destacados en esta categoría</p>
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

export default UsuariosPopulares;
