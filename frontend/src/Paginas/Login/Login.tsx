import styles from "./Login.module.css";
import { type ChangeEvent, useState } from "react";
import { useAuth } from "../../Contexto/AuthContext";
import { useTheme } from "../../Contexto/ThemeContext";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import type { ErrorCampoDTO, ErrorRespuestaDTO } from "../../Datos/Tipos";
import LogoClaro from "../../assets/LogoClaro.png";
import LogoOscuro from "../../assets/LogoOscuro.png";

function Login() {
  const contexto = useAuth();

  const { login } = contexto;
  const { theme } = useTheme();

  const [usuario, setUsuario] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [mostrarPassword, setMostrarPassword] = useState<boolean>(false);
  const [errores, setErrores] = useState<ErrorCampoDTO[]>([]);

  const navigate = useNavigate();

  const funcionSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await login(usuario, password);
      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        toast.error("No se pudo realizar la operación");
      } else if (typeof error === "object" && error !== null) {
        const a = error as ErrorRespuestaDTO;
        setErrores(a.errores);
      }
    }
  };

  const errorLogin = errores.find((error) => error.campo === "login")?.mensaje;

  return (
    <section className={styles.contenedor}>
      <div className={styles.columnaFormulario}>
        <div className={styles.tarjetaLogin}>
          <Link to="/" className={styles.logo}>
            <img
              src={theme === "light" ? LogoClaro : LogoOscuro}
              alt="BookPoint"
            />
          </Link>

          <div className={styles.titulo}>
            <h1>Inicia sesión</h1>
          </div>

          <form onSubmit={funcionSubmit} className={styles.formulario}>
            <div className={styles.campoUsuario}>
              <label htmlFor="usuario">Nombre de usuario</label>
              <input
                type="text"
                id="usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
                maxLength={25}
                className={styles.input}
              />
            </div>

            <div className={styles.campoPassword}>
              <label htmlFor="pass">Contraseña</label>
              <div className={styles.contenedorPassword}>
                <input
                  type={mostrarPassword ? "text" : "password"}
                  id="pass"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  maxLength={50}
                  className={styles.input}
                />

                <button
                  type="button"
                  className={styles.botonPassword}
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                  aria-label={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                >
                  {mostrarPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            {errorLogin && (
              <div className={styles.mensajeError} role="alert">
                <AlertCircle size={16} />
                <span>{errorLogin}</span>
              </div>
            )}

            <button type="submit" className={styles.botonLogin}>
              Iniciar sesión
            </button>

            <div className={styles.enlaceRegistro}>
              <span>¿No tienes una cuenta?</span>
              <Link to="/registro">Regístrate</Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;
