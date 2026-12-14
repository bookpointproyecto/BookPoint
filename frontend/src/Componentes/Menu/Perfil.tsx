import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import styles from "./Perfil.module.css";
import { useAuth } from "../../Contexto/AuthContext";
import {
  List,
  MessageSquareText,
  LogOut,
  UserRound,
  Bookmark,
  BookOpen,
  BookCheck,
  Settings,
  UsersRound,
} from "lucide-react";

function Perfil() {
  const contexto = useAuth();

  const { datosPerfil, logout, usuario } = contexto;
  const [desplegado, setDesplegado] = useState<boolean>(false);
  const contenedorRef = useRef<HTMLDivElement>(null);

  const rutaBiblioteca = usuario?.nombreUsuario
    ? `/biblioteca/${encodeURIComponent(usuario.nombreUsuario)}`
    : null;

  useEffect(() => {
    const detectarClick = (event: PointerEvent) => {
      if (
        contenedorRef.current &&
        event.target instanceof Node &&
        !contenedorRef.current.contains(event.target)
      ) {
        setDesplegado(false);
      }
    };

    document.addEventListener("pointerdown", detectarClick);
    return () => document.removeEventListener("pointerdown", detectarClick);
  }, []);

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        type="button"
        className={styles.botonPerfil}
        onClick={() => setDesplegado(!desplegado)}
        aria-label="Menú de usuario"
      >
        <img
          src={
            datosPerfil?.imagenPerfil
              ? `${datosPerfil.imagenPerfil}`
              : "/UsuarioIcono.png"
          }
          alt="Perfil"
        />
      </button>

      {desplegado && (
        <div className={styles.menuDesplegable}>
          <Link
            to={`${rutaBiblioteca}/libros`}
            className={styles.enlace}
            onClick={() => setDesplegado(false)}
          >
            <UserRound size={16} />
            <span>Mi perfil</span>
          </Link>

          <hr className={styles.separador} />

          <div className={styles.seccionLibros}>
            <span>Libros</span>

            <Link
              to={`${rutaBiblioteca}/libroFiltros?estado=Quiero%20leer`}
              className={styles.enlace}
              onClick={() => setDesplegado(false)}
            >
              <Bookmark size={16} />
              <span>Quiero leer</span>
            </Link>

            <Link
              to={`${rutaBiblioteca}/libroFiltros?estado=Leyendo`}
              className={styles.enlace}
              onClick={() => setDesplegado(false)}
            >
              <BookOpen size={16} />
              <span>Leyendo</span>
            </Link>

            <Link
              to={`${rutaBiblioteca}/libroFiltros?estado=Terminado`}
              className={styles.enlace}
              onClick={() => setDesplegado(false)}
            >
              <BookCheck size={16} />
              <span>Terminado</span>
            </Link>
          </div>

          <hr className={styles.separador} />

          <Link
            to={`${rutaBiblioteca}/listas`}
            className={styles.enlace}
            onClick={() => setDesplegado(false)}
          >
            <List size={16} />
            <span>Listas</span>
          </Link>

          <Link
            to={`${rutaBiblioteca}/reviews`}
            className={styles.enlace}
            onClick={() => setDesplegado(false)}
          >
            <MessageSquareText size={16} />
            <span>Reseñas</span>
          </Link>

          <Link
            to={`${rutaBiblioteca}/red?tipo=siguiendo`}
            className={styles.enlace}
            onClick={() => setDesplegado(false)}
          >
            <UsersRound size={16} />
            <span>Red</span>
          </Link>

          <Link
            to="/ajustes"
            className={styles.enlace}
            onClick={() => setDesplegado(false)}
          >
            <Settings size={16} />
            <span>Ajustes</span>
          </Link>

          <hr className={styles.separador} />

          <Link
            to="/"
            className={styles.cerrarSesion}
            onClick={() => {
              setDesplegado(false);
              logout();
            }}
          >
            <LogOut size={16} />
            <span>Cerrar sesión</span>
          </Link>
        </div>
      )}
    </div>
  );
}

export default Perfil;
