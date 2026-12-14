import styles from "./Ajustes.module.css";
import { useAuth } from "../../Contexto/AuthContext";
import { useState, useRef, useEffect } from "react";
import { Pencil, CircleAlert } from "lucide-react";
import { type UsuarioInfoDTO, type ErrorCampoDTO } from "../../Datos/Tipos";
import { toast } from "sonner";

import ModalConfirmacion from "../../Componentes/UI/ModalConfirmacion";
import { borrarCuenta } from "../../Servicios/PerfilApi";

import { Navigate } from "react-router";

function Ajustes() {
  const contexto = useAuth();

  if (!contexto) {
    throw new Error("Falta AuthProvider");
  }

  const { usuario, actualizarPerfil, datosPerfil, token, logout } = contexto;

  const inputImagenRef = useRef<HTMLInputElement>(null);

  const [archivoImagen, setArchivoImagen] = useState<File | null>(null);
  const [vistaPrevia, setVistaPrevia] = useState<string | null>(null);

  const [datos, setDatos] = useState<UsuarioInfoDTO | null>(datosPerfil);

  const [modalBorrar, setModalBorrar] = useState<boolean>(false);
  const [errores, setErrores] = useState<ErrorCampoDTO[] | null>(null);

  useEffect(() => {
    if (!archivoImagen) return;
    const url = URL.createObjectURL(archivoImagen);
    const crearUrlTemporal = () => {
      setVistaPrevia(url);
    };
    crearUrlTemporal();
    return () => URL.revokeObjectURL(url);
  }, [archivoImagen]);

  const guardarCambios = async () => {
    if (datos === null) return;

    const nuevosErrores: ErrorCampoDTO[] = [];

    if (datos.nombre.trim().length === 0) {
      nuevosErrores.push({
        campo: "nombre",
        mensaje: "El nombre es obligatorio.",
      });
    } else if (
      datos.nombre.trim().length < 3 ||
      datos.nombre.trim().length > 25
    ) {
      nuevosErrores.push({
        campo: "nombre",
        mensaje: "El nombre debe tener entre 3 y 25 caracteres.",
      });
    }

    if (archivoImagen && archivoImagen?.size > 5 * 1024 * 1024) {
      nuevosErrores.push({
        campo: "imagenPerfil",
        mensaje: "La imagen no puede superar 5 MB",
      });
    }

    setErrores(nuevosErrores);

    if (nuevosErrores.length > 0) {
      return;
    }

    try {
      await actualizarPerfil({
        ...datos,
        imagenPerfil: archivoImagen,
      });

      setArchivoImagen(null);

      toast.success("Cambios guardados");
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron guardar los cambios");
    }
  };

  const borrarcuenta = async () => {
    try {
      const cuentaBorrada = await borrarCuenta(token);

      if (!cuentaBorrada) {
        toast.error("Error al borrar el usuario");
        return;
      }
    } catch (error) {
      console.log(error);
      toast.error("No se pudo completar la operacion");
      return;
    }

    logout();
  };
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return (
    <main className={styles.contenedor}>
      <div className={styles.contenido}>
        <h1>Ajustes</h1>

        {errores && errores.length > 0 && (
          <div className={styles.errores}>
            <div className={styles.cabeceraErrores}>
              <CircleAlert size={18} fill="#ff6467" stroke="#fef2f2" />
              <p>
                {errores.length} {errores.length > 1 ? "problemas" : "problema"}{" "}
                actualizando el perfil
              </p>
            </div>

            <ul>
              {errores.map((error) => (
                <li key={error.campo}>{error.mensaje}</li>
              ))}
            </ul>
          </div>
        )}

        <section className={styles.seccionPerfil}>
          <div className={styles.cabeceraSeccion}>
            <h2>Perfil</h2>
          </div>

          <div className={styles.seccionSuperior}>
            <div className={styles.bloqueImagenPerfil}>
              <h3>Imagen de perfil</h3>
              <div
                className={styles.contenedorImagenPerfil}
                onClick={() => inputImagenRef.current?.click()}
              >
                <img
                  src={
                    vistaPrevia ??
                    (datos?.imagenPerfil
                      ? `${datos.imagenPerfil}`
                      : "/UsuarioIcono.png")
                  }
                  alt="Foto de perfil"
                />
                <div className={styles.imagenPerfilEditar}>
                  <Pencil size={20} />
                </div>
              </div>
            </div>

            <input
              ref={inputImagenRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              hidden
              onChange={(e) => {
                const archivo = e.target.files?.[0];
                if (!archivo) return;
                setArchivoImagen(archivo);
              }}
            />

            <div className={styles.bloqueDatosPerfil}>
              <div className={styles.camposNombre}>
                <div className={styles.campo}>
                  <label htmlFor="username">Nombre de usuario</label>
                  <input
                    type="text"
                    id="username"
                    value={`@${usuario?.nombreUsuario}`}
                    readOnly
                    disabled={true}
                  />
                </div>
                <div className={styles.campo}>
                  <label htmlFor="name">Nombre</label>
                  <input
                    type="text"
                    id="name"
                    value={datos?.nombre ?? ""}
                    maxLength={25}
                    onChange={(e) =>
                      setDatos((datos) => {
                        if (datos === null) return null;
                        return {
                          ...datos,
                          nombre: e.target.value,
                        };
                      })
                    }
                  />
                </div>
              </div>

              <div className={styles.campo}>
                <label htmlFor="bio">Sobre mi</label>
                <textarea
                  rows={5}
                  cols={50}
                  maxLength={200}
                  id="bio"
                  value={datos?.descripcion ?? ""}
                  onChange={(e) =>
                    setDatos((datos) => {
                      if (datos === null) return null;
                      return {
                        ...datos,
                        descripcion: e.target.value,
                      };
                    })
                  }
                />
              </div>

              <div className={styles.acciones}>
                <button type="button" onClick={guardarCambios}>
                  <span>Guardar cambios</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.seccionBorrarCuenta}>
          <div className={styles.cabeceraSeccion}>
            <h2>Cuenta</h2>
          </div>

          <button
            className={styles.botonBorrarCuenta}
            type="button"
            onClick={() => setModalBorrar(true)}
          >
            Borrar cuenta
          </button>
        </section>
      </div>

      <ModalConfirmacion
        abierto={modalBorrar}
        titulo="Borrar cuenta"
        mensaje="Se cerrará tu sesión y todos los datos asociados a tu cuenta se eliminarán permanentemente de nuestra base de datos. Esta acción es irreversible."
        onCancelar={() => setModalBorrar(false)}
        onConfirmar={borrarcuenta}
      />
    </main>
  );
}

export default Ajustes;
