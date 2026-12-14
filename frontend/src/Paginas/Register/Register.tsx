import styles from "./Register.module.css";
import { type FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../../Contexto/AuthContext";
import { useTheme } from "../../Contexto/ThemeContext";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { type ErrorCampoDTO, type ErrorRespuestaDTO } from "../../Datos/Tipos";
import { toast } from "sonner";
import LogoClaro from "../../assets/LogoClaro.png";
import LogoOscuro from "../../assets/LogoOscuro.png";

function Register() {
  const contexto = useAuth();
  const { register } = contexto;
  const { theme } = useTheme();

  const [usuario, setUsuario] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [passwordRepetida, setPasswordRepetida] = useState<string>("");
  const [errores, setErrores] = useState<ErrorCampoDTO[]>([]);

  const [mostrarPassword, setMostrarPassword] = useState<boolean>(false);
  const [mostrarPasswordRepetida, setMostrarPasswordRepetida] =
    useState<boolean>(false);

  const navigate = useNavigate();

  const funcionSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nuevosErrores: ErrorCampoDTO[] = [];

    if (password.length < 8) {
      nuevosErrores.push({
        campo: "password",
        mensaje: "La contraseña tiene que tener al menos 8 caracteres",
      });
    } else if (password && passwordRepetida !== password) {
      nuevosErrores.push({
        campo: "passwordRepetida",
        mensaje:
          "La contraseña debe coincidir con la confirmación de contraseña.",
      });
    }

    if (usuario.length < 3 || usuario.length > 25) {
      nuevosErrores.push({
        campo: "nombreUsuario",
        mensaje: "El nombre debe tener entre 3 y 25 caracteres",
      });
    }

    setErrores(nuevosErrores);
    if (nuevosErrores.length > 0) {
      return;
    }
    try {
      await register(usuario, password);
      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        toast.error("No se pudo realizar la operacion");
      } else if (typeof error === "object" && error !== null) {
        const a = error as ErrorRespuestaDTO;
        setErrores(a.errores);
      }
    }
  };

  const errorNobreUsuario = errores.find(
    (error) => error.campo === "nombreUsuario",
  )?.mensaje;
  const errorPassword = errores.find(
    (error) => error.campo === "password",
  )?.mensaje;
  const errorPasswordRepetida = errores.find(
    (error) => error.campo === "passwordRepetida",
  )?.mensaje;

  return (
    <section className={styles.contenedor}>
      <div className={styles.contenedorRegistro}>
        <div className={styles.tarjetaRegistro}>
          <Link to="/" className={styles.logo}>
            <img
              src={theme === "light" ? LogoClaro : LogoOscuro}
              alt="BookPoint"
            />
          </Link>

          <div className={styles.titulo}>
            <h1>Crear cuenta</h1>
          </div>

          <form onSubmit={funcionSubmit} className={styles.formulario}>
            <div className={styles.campoUsuario}>
              <label htmlFor="usuario">Nombre de usuario *</label>
              <input
                type="text"
                id="usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
                maxLength={25}
                className={styles.input}
              />
              {errorNobreUsuario && (
                <p className={styles.errorCampo}>
                  <AlertCircle size={14} />
                  <span>{errorNobreUsuario}</span>
                </p>
              )}
            </div>

            <div className={styles.campoPassword}>
              <label htmlFor="pass">Contraseña *</label>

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
              {errorPassword && (
                <p className={styles.errorCampo}>
                  <AlertCircle size={14} />
                  <span>{errorPassword}</span>
                </p>
              )}
            </div>

            <div className={styles.campoPassword}>
              <label htmlFor="passRepetida">Confirmar contraseña *</label>

              <div className={styles.contenedorPassword}>
                <input
                  type={mostrarPasswordRepetida ? "text" : "password"}
                  id="passRepetida"
                  value={passwordRepetida}
                  onChange={(e) => setPasswordRepetida(e.target.value)}
                  required
                  maxLength={50}
                  className={styles.input}
                />

                <button
                  type="button"
                  className={styles.botonPassword}
                  onClick={() =>
                    setMostrarPasswordRepetida(!mostrarPasswordRepetida)
                  }
                  aria-label={
                    mostrarPasswordRepetida
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                >
                  {mostrarPasswordRepetida ? (
                    <Eye size={18} />
                  ) : (
                    <EyeOff size={18} />
                  )}
                </button>
              </div>
              {errorPasswordRepetida && (
                <p className={styles.errorCampo}>
                  <AlertCircle size={14} />
                  <span>{errorPasswordRepetida}</span>
                </p>
              )}
            </div>

            <button type="submit" className={styles.botonRegistro}>
              Crear cuenta
            </button>

            <div className={styles.enlaceLogin}>
              <span>¿Ya tienes una cuenta?</span>
              <Link to="/login">Inicia sesión</Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Register;
