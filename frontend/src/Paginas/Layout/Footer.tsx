import { Link } from "react-router";
import { useAuth } from "../../Contexto/AuthContext";
import { useTheme } from "../../Contexto/ThemeContext";
import LogoClaro from "../../assets/LogoClaro.png";
import LogoOscuro from "../../assets/LogoOscuro.png";
import styles from "./Footer.module.css";

function Footer() {
  const contexto = useAuth();
  const { token, usuario } = contexto;
  const { theme } = useTheme();

  return (
    <footer className={styles.contenedor}>
      <div className={styles.contenido}>
        <div className={styles.marca}>
          <Link to="/" className={styles.logotipo}>
            <img
              src={theme === "light" ? LogoClaro : LogoOscuro}
              alt="BookPoint"
              className={styles.iconoLogotipo}
            />
          </Link>
          <p>Descubre, organiza y comparte tus lecturas.</p>
        </div>

        <nav className={styles.navegacion}>
          <div className={styles.grupo}>
            <h3>Descubrir</h3>
            <Link to="/">Inicio</Link>
            <Link to="/explorar">Explorar</Link>
          </div>

          {token && (
            <div className={styles.grupo}>
              <h3>Mi biblioteca</h3>
              <Link to={`/biblioteca/${usuario?.nombreUsuario}/libros`}>
                Mis libros
              </Link>
              <Link to={`/biblioteca/${usuario?.nombreUsuario}/listas`}>
                Mis listas
              </Link>
              <Link to={`/biblioteca/${usuario?.nombreUsuario}/reviews`}>
                Mis reseñas
              </Link>
            </div>
          )}
        </nav>
      </div>

      <div className={styles.inferior}>
        <span>© 2026 BookPoint</span>
      </div>
    </footer>
  );
}

export default Footer;
