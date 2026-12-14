import { useAuth } from "../../Contexto/AuthContext";
import { useParams, Link } from "react-router";
import { LoaderCircle } from "lucide-react";
import BotonSeguir from "../../Componentes/Red/BotonSeguir";
import { useRed } from "./useRed";
import styles from "./Red.module.css";

function Red() {
  const { nombreUsuario } = useParams();

  const contexto = useAuth();

  const { token, usuario } = contexto;

  const {
    usuarios,
    cargando,
    cargandoMas,
    elementoFinalRef,
    tipo,
    cambiarTipo,
    gestionarFollow,
  } = useRed(nombreUsuario, token);

  const perfilPropio = Boolean(
    token && usuario?.nombreUsuario === nombreUsuario,
  );

  return (
    <main className={styles.contenedor}>
      <nav className={styles.navegacion}>
        <button
          type="button"
          className={`${styles.botonNavegacion} ${
            tipo === "siguiendo" ? styles.activo : ""
          }`}
          onClick={() => cambiarTipo("siguiendo")}
        >
          Siguiendo
        </button>
        <button
          type="button"
          className={`${styles.botonNavegacion} ${
            tipo === "seguidores" ? styles.activo : ""
          }`}
          onClick={() => cambiarTipo("seguidores")}
        >
          Seguidores
        </button>
      </nav>

      <div className={styles.listado}>
        {cargando ? (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        ) : usuarios.length > 0 ? (
          <ul className={styles.lista}>
            {usuarios.map((persona) => (
              <li key={persona.nombreUsuario}>
                <div className={styles.tarjeta}>
                  <Link
                    to={`/biblioteca/${encodeURIComponent(persona.nombreUsuario)}/libros`}
                    className={styles.enlacePerfil}
                  >
                    <img
                      src={persona.imagenPerfil ?? "/UsuarioIcono.png"}
                      alt={`Foto de perfil de ${persona.nombreUsuario}`}
                    />

                    <div className={styles.informacion}>
                      <span className={styles.nombre}>{persona.nombre}</span>

                      <span className={styles.nombreUsuario}>
                        @{persona.nombreUsuario}
                      </span>
                    </div>
                  </Link>

                  {token &&
                    usuario?.nombreUsuario !== persona.nombreUsuario && (
                      <BotonSeguir
                        siguiendo={persona.userFollow}
                        onClick={() => gestionarFollow(persona)}
                      />
                    )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.mensajeVacio}>
            {tipo === "seguidores"
              ? perfilPropio
                ? "Todavía no tienes seguidores."
                : `${nombreUsuario} todavía no tiene seguidores.`
              : perfilPropio
                ? "Todavía no sigues a ningún usuario."
                : `${nombreUsuario} todavía no sigue a ningún usuario.`}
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

export default Red;
