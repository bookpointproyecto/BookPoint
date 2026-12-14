import { Link, useLocation } from "react-router";
import { Search, Sun, LoaderCircle, Moon, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { type LibroResumenDTO } from "../../Datos/Tipos";
import styles from "./BarraMenu.module.css";
import SinPortada from "../../assets/SinPortada.jpg";
import Perfil from "./Perfil";
import { useTheme } from "../../Contexto/ThemeContext";
import { recuperarSugerenciasLibros } from "../../Servicios/LibrosAPI";
import { useAuth } from "../../Contexto/AuthContext";
import LogoClaro from "../../assets/LogoClaro.png";
import LogoOscuro from "../../assets/LogoOscuro.png";

function BarraBusqueda({
  texto,
  cambiarTexto,
  sugerencias,
  cargando,
}: {
  texto: string;
  cambiarTexto: (texto: string) => void;
  sugerencias: LibroResumenDTO[];
  cargando: boolean;
}) {
  const [mostrarSugerencias, setMostrarSugerencias] = useState(false);
  const formularioRef = useRef<HTMLFormElement | null>(null);
  const Submit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

  useEffect(() => {
    const detectarClickFuera = (evento: PointerEvent) => {
      if (
        formularioRef.current &&
        evento.target instanceof Node &&
        !formularioRef.current.contains(evento.target)
      ) {
        setMostrarSugerencias(false);
      }
    };

    document.addEventListener("pointerdown", detectarClickFuera);
    return () =>
      document.removeEventListener("pointerdown", detectarClickFuera);
  }, []);

  const parametros = new URLSearchParams({ busqueda: texto });

  return (
    <form
      ref={formularioRef}
      className={styles.formularioBusqueda}
      onSubmit={Submit}
    >
      <div className={styles.contenidoBusqueda}>
        {cargando ? (
          <LoaderCircle className={styles.iconoCargando} size={16} />
        ) : (
          <Search size={16} />
        )}

        <input
          type="search"
          placeholder="Buscar libros..."
          onFocus={() => setMostrarSugerencias(true)}
          value={texto}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            cambiarTexto(event.target.value)
          }
        />
      </div>

      {mostrarSugerencias && sugerencias.length > 0 && (
        <div className={styles.desplegableBusqueda}>
          {sugerencias.map((libro) => (
            <Link
              to={`/detalle/${libro.idEdicion}`}
              onClick={() => {
                localStorage.setItem(
                  `BookPoint:libro:${libro.idEdicion}`,
                  JSON.stringify(libro),
                );
                setMostrarSugerencias(false);
              }}
              className={styles.sugerencia}
              key={libro.idEdicion}
            >
              <img
                src={libro.cover || SinPortada}
                alt={`Portada de ${libro.titulo}`}
              />
              <div className={styles.contenidoSugerencia}>
                <h3>{libro.titulo}</h3>
                <p>{libro.autor}</p>
              </div>
            </Link>
          ))}
          <Link
            to={`/explorar?${parametros.toString()}`}
            onClick={() => setMostrarSugerencias(false)}
            className={styles.verTodos}
          >
            Ver todos los resultados para "{texto}"
          </Link>
        </div>
      )}
    </form>
  );
}

function MenuColecciones() {
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const detectarClickFuera = (evento: PointerEvent) => {
      if (
        contenedorRef.current &&
        evento.target instanceof Node &&
        !contenedorRef.current.contains(evento.target)
      ) {
        setAbierto(false);
      }
    };

    document.addEventListener("pointerdown", detectarClickFuera);
    return () =>
      document.removeEventListener("pointerdown", detectarClickFuera);
  }, []);

  return (
    <div className={styles.menuColecciones} ref={contenedorRef}>
      <button
        type="button"
        className={styles.botonColecciones}
        onClick={() => setAbierto((prev) => !prev)}
        aria-expanded={abierto}
      >
        <span>Colecciones</span>
        <ChevronDown size={16} className={styles.iconoChevron} />
      </button>

      {abierto && (
        <div className={styles.desplegableColecciones}>
          <Link
            to="/colecciones/masPopulares"
            className={styles.opcionColeccion}
            onClick={() => setAbierto(false)}
          >
            Libros más populares
          </Link>
          <Link
            to="/colecciones/masLeidos"
            className={styles.opcionColeccion}
            onClick={() => setAbierto(false)}
          >
            Libros más leídos
          </Link>
          <Link
            to="/colecciones/masValorados"
            className={styles.opcionColeccion}
            onClick={() => setAbierto(false)}
          >
            Libros mejor valorados
          </Link>
          <Link
            to="/reviews/populares"
            className={styles.opcionColeccion}
            onClick={() => setAbierto(false)}
          >
            Reseñas más populares
          </Link>
          <Link
            to="/usuarios/populares"
            className={styles.opcionColeccion}
            onClick={() => setAbierto(false)}
          >
            Usuarios más populares
          </Link>
        </div>
      )}
    </div>
  );
}

function BotonTema() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.botonTema}
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}

function BarraMenu() {
  const { usuario } = useAuth();
  const { theme } = useTheme();
  const [texto, setTexto] = useState<string>("");
  const [sugerencias, setSugerencias] = useState<LibroResumenDTO[]>([]);
  const [cargandoSugerencias, setCargandoSugerencias] =
    useState<boolean>(false);

  const location = useLocation();
  const paginaExplorar = location.pathname === "/explorar";

  const actualizarTexto = (textoNuevo: string) => {
    setTexto(textoNuevo);
    if (textoNuevo.trim().length === 0) {
      setSugerencias([]);
      setCargandoSugerencias(false);
    }
  };

  useEffect(() => {
    if (texto.trim().length === 0) return;

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      setCargandoSugerencias(true);
      const parametros = new URLSearchParams({ titulo: texto });

      try {
        const libros = await recuperarSugerenciasLibros(
          parametros,
          controller.signal,
        );

        if (controller.signal.aborted) return;
        setSugerencias(libros);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.log(error);
      } finally {
        if (!controller.signal.aborted) {
          setCargandoSugerencias(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [texto]);

  return (
    <header className={styles.contenedor}>
      <div className={styles.contenido}>
        <Link to="/" className={styles.logotipo}>
          <img
            src={theme === "light" ? LogoClaro : LogoOscuro}
            alt="BookPoint"
            className={styles.iconoLogotipo}
          />
        </Link>

        <nav className={styles.navegacionPrincipal}>
          <Link to="/explorar" className={styles.enlaceExplorar}>
            Explorar
          </Link>

          <MenuColecciones />
        </nav>

        <div className={styles.contenedorBusqueda}>
          {!paginaExplorar && (
            <BarraBusqueda
              texto={texto}
              cambiarTexto={actualizarTexto}
              sugerencias={sugerencias}
              cargando={cargandoSugerencias}
            />
          )}
        </div>

        <BotonTema />

        {usuario ? (
          <Perfil />
        ) : (
          <div className={styles.acciones}>
            <Link to="/login" className={styles.enlaceLogin}>
              Iniciar Sesión
            </Link>
            <Link to="/registro" className={styles.enlaceRegistro}>
              Registrarse
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default BarraMenu;
