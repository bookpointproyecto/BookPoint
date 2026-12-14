import styles from "./FormularioLista.module.css";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { Trash } from "lucide-react";
import { useAuth } from "../../Contexto/AuthContext";
import { type ErrorCampoDTO, type ErrorRespuestaDTO } from "../../Datos/Tipos";
import { toast } from "sonner";
import ModalConfirmacion from "../../Componentes/UI/ModalConfirmacion";
import {
  eliminarListaApi,
  recuperarInformacionLista,
  crearListaApi,
  actualizarListaApi,
} from "../../Servicios/ListasApi";

function FormularioLista({ modo }: { modo: "crear" | "editar" }) {
  const { idLista } = useParams();

  const [listaNombre, setListaNombre] = useState<string>("");
  const [listaDescripcion, setListaDescripcion] = useState<string>("");

  const [mostrarModal, setMostrarModal] = useState<boolean>(false);
  const navigate = useNavigate();

  const [errores, setErrores] = useState<ErrorCampoDTO[]>([]);

  const contexto = useAuth();
  const { token, usuario } = contexto;

  useEffect(() => {
    if (!idLista || modo === "crear") return;

    const cargarLista = async () => {
      try {
        const datos = await recuperarInformacionLista(Number(idLista), token);

        setListaNombre(datos.nombre);
        setListaDescripcion(datos.descripcion);
      } catch (error) {
        console.log(error);
      }
    };
    cargarLista();
  }, [idLista, token, modo]);

  const guardarLista = async (e: React.FormEvent) => {
    e.preventDefault();

    const nuevosErrores: ErrorCampoDTO[] = [];

    if (listaNombre.trim().length === 0) {
      nuevosErrores.push({
        campo: "nombre",
        mensaje: "El nombre es obligatorio.",
      });
    } else if (listaNombre.trim().length < 3) {
      nuevosErrores.push({
        campo: "nombre",
        mensaje: "El nombre debe tener al menos 3 caracteres.",
      });
    }

    if (listaDescripcion.length > 200) {
      nuevosErrores.push({
        campo: "descripcion",
        mensaje: "La descripción no puede superar los 200 caracteres.",
      });
    }

    setErrores(nuevosErrores);

    if (nuevosErrores.length > 0) {
      return;
    }

    try {
      const respuesta =
        modo === "crear"
          ? await crearListaApi(listaNombre.trim(), listaDescripcion, token)
          : await actualizarListaApi(
              idLista,
              listaNombre.trim(),
              listaDescripcion,
              token,
            );

      if (!respuesta.ok) {
        if (respuesta.status === 400 || respuesta.status === 409) {
          const error: ErrorRespuestaDTO = await respuesta.json();

          if (error.errores.length > 0) {
            setErrores(error.errores);
          } else {
            toast.error(error.mensaje);
          }
        } else {
          toast.error("No se pudo completar la operación.");
        }

        return;
      }
      toast.success(
        modo === "crear"
          ? "Lista creada correctamente."
          : "Lista modificada correctamente.",
      );

      if (usuario) {
        navigate(
          `/biblioteca/${encodeURIComponent(usuario.nombreUsuario)}/listas`,
        );
      }
    } catch (error) {
      if (error instanceof Error) {
        console.error(error);

        toast.error("No se pudo completar la operación.");
      }
    }
  };

  const eliminarLista = async () => {
    try {
      const respuesta = await eliminarListaApi(idLista, token);

      if (!respuesta) {
        toast.error("Error al eliminar la lista.");
        return;
      }

      toast.success("Lista eliminada correctamente.");

      navigate(`/biblioteca/${usuario?.nombreUsuario}/listas`);
    } catch (error) {
      console.error("Error al eliminar la lista:", error);
      toast.error("No se pudo conectar con el servidor.");
    }
  };

  const errorNombre = errores.find(
    (error) => error.campo === "nombre",
  )?.mensaje;
  const errorDescripcion = errores.find(
    (error) => error.campo === "descripcion",
  )?.mensaje;

  return (
    <main className={styles.contenedor}>
      <h1>{modo === "crear" ? "Crear lista" : "Editar lista"}</h1>
      <form
        onSubmit={(event) => guardarLista(event)}
        className={styles.formulario}
      >
        <div className={styles.campoNombre}>
          <label htmlFor="nombreLista">Nombre de la lista</label>
          <input
            type="text"
            id="nombreLista"
            maxLength={80}
            value={listaNombre}
            onChange={(event) => {
              setListaNombre(event.target.value);
              setErrores((errores) =>
                errores.filter((error) => error.campo !== "nombre"),
              );
            }}
          />

          {errorNombre && <p className={styles.error}>{errorNombre}</p>}
        </div>
        <div className={styles.campoDescripcion}>
          <label htmlFor="descripcionLista">Descripcion</label>
          <textarea
            rows={5}
            maxLength={200}
            id="descripcionLista"
            value={listaDescripcion}
            onChange={(event) => {
              setListaDescripcion(event.target.value);
              setErrores((errores) =>
                errores.filter((error) => error.campo !== "descripcion"),
              );
            }}
          />
          {errorDescripcion && (
            <p className={styles.error}>{errorDescripcion}</p>
          )}
        </div>
        <div className={styles.acciones}>
          <div className={styles.contenedorEliminar}>
            {modo === "editar" && (
              <button
                type="button"
                className={`${styles.boton} ${styles.botonEliminar}`}
                onClick={() => setMostrarModal(true)}
              >
                <Trash size={20} />
                <span>Borrar lista</span>
              </button>
            )}
          </div>

          <div className={styles.grupoBotones}>
            <button
              type="button"
              className={`${styles.boton} ${styles.botonCancelar}`}
              onClick={() =>
                navigate(`/biblioteca/${usuario?.nombreUsuario}/listas`)
              }
            >
              <span>Cancelar</span>
            </button>

            <button
              type="submit"
              className={`${styles.boton} ${styles.botonGuardar}`}
            >
              <span>Guardar</span>
            </button>
          </div>
        </div>
      </form>

      <ModalConfirmacion
        abierto={mostrarModal}
        titulo={`Eliminar lista ${listaNombre}`}
        mensaje="¿Estás seguro de que quieres eliminar esta lista?"
        onCancelar={() => setMostrarModal(false)}
        onConfirmar={eliminarLista}
      />
    </main>
  );
}

export default FormularioLista;
