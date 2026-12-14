import {
  type EstadoLibro,
  type DetalleLibroDTO,
  type ErrorRespuestaDTO,
  type LibroListaDTO,
} from "../../Datos/Tipos";

import {
  Bookmark,
  BookOpen,
  BookCheck,
  Trash2,
  ChevronDown,
  List,
  ChevronRight,
  ChevronLeft,
  Plus,
} from "lucide-react";

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../Contexto/AuthContext";
import { type ListaResumenDTO } from "../../Datos/Tipos";
import styles from "./BotonEstado.module.css";

import { toast } from "sonner";
import {
  guardarEstadoLibro,
  eliminarEstadoLibro,
} from "../../Servicios/BibliotecaAPI";

import {
  recuperarResumenListas,
  crearListaApi,
  guardarLibroListaApi,
  eliminarLibroListaApi,
} from "../../Servicios/ListasApi";

function BotonEstado({
  actualizarEstadoLibro,
  libro,
}: {
  actualizarEstadoLibro: (estado: EstadoLibro | null) => void;
  libro: DetalleLibroDTO;
}) {
  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);
  const [mostrarListas, setMostrarListas] = useState<boolean>(false);
  const [mostrarPanelCrear, setMostrarPanelCrear] = useState<boolean>(false);

  const [listaNombre, setListaNombre] = useState<string>("");
  const [listaDescripcion, setListaDescripcion] = useState<string>("");

  const [filtro, setFiltro] = useState<string>("");

  const [listas, setListas] = useState<ListaResumenDTO[]>([]);

  const [abrirDerecha, setAbrirDerecha] = useState<boolean>(false);

  const navigate = useNavigate();

  const contenedorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detectarClick = (e: PointerEvent) => {
      if (!contenedorRef) return;

      if (
        contenedorRef.current &&
        e.target instanceof Node &&
        !contenedorRef.current.contains(e.target)
      ) {
        setMostrarDesplegable(false);
        setMostrarListas(false);
        setMostrarPanelCrear(false);
      }
    };

    document.addEventListener("pointerdown", detectarClick);

    return () => {
      document.removeEventListener("pointerdown", detectarClick);
    };
  }, [mostrarDesplegable]);

  const contexto = useAuth();
  const { token } = contexto;

  const colorBoton =
    libro.estado == null
      ? ""
      : libro.estado === "Quiero leer"
        ? styles.estadoQuieroLeer
        : libro.estado === "Leyendo"
          ? styles.estadoLeyendo
          : styles.estadoTerminado;

  const IconoEstado =
    libro.estado == null
      ? Bookmark
      : libro.estado === "Quiero leer"
        ? Bookmark
        : libro.estado === "Leyendo"
          ? BookOpen
          : BookCheck;

  const abrirSelectorEstado = () => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!mostrarDesplegable && contenedorRef.current) {
      const rect = contenedorRef.current.getBoundingClientRect();
      setAbrirDerecha(rect.left < window.innerWidth / 2);
    }

    setMostrarDesplegable((valor) => !valor);
  };

  const cambiarEstadoLibro = async (estado: EstadoLibro) => {
    if (!token) return;

    const objeto: DetalleLibroDTO = {
      ...libro,
      estado: estado,
    };

    try {
      await guardarEstadoLibro(objeto, token);

      actualizarEstadoLibro(estado);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);

        if (error.message === "Error al cambiar el estado") {
          toast.error(error.message);
        } else {
          toast.error("No se pudo completar la operación.");
        }
      } else {
        toast.error("No se pudo completar la operación.");
      }
    }
  };

  const quitarEstadoLibro = async () => {
    if (!token) return;

    try {
      await eliminarEstadoLibro(libro.idObra, token);

      actualizarEstadoLibro(null);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);

        if (error.message === "Error al eliminar el estado del libro") {
          toast.error(error.message);
        } else {
          toast.error("No se pudo completar la operación.");
        }
      } else {
        toast.error("No se pudo completar la operación.");
      }
    }
  };

  const recuperarListas = async () => {
    try {
      const datos = await recuperarResumenListas(libro.idObra, token);

      setListas(datos);
    } catch (error) {
      if (error instanceof TypeError) {
        console.error("No se pudo conectar con el servidor:", error);
      } else if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("Error al recuperar las listas");
      }
    }
  };

  const accionesLibroLista = async (checked: boolean, idLista: number) => {
    try {
      let respuesta: Response;

      if (checked) {
        const datos: LibroListaDTO = {
          idLista,
          detalleLibro: libro,
        };

        respuesta = await guardarLibroListaApi(datos, token);
      } else {
        respuesta = await eliminarLibroListaApi(idLista, libro.idObra, token);
      }

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      setListas((listas) =>
        listas.map((lista) =>
          lista.id === idLista ? { ...lista, contieneLibro: checked } : lista,
        ),
      );
    } catch (error) {
      if (error instanceof TypeError) {
        console.error("No se pudo conectar con el servidor:", error);
      } else if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("Error al modificar el libro de la lista");
      }

      toast.error("No se pudo completar la operación.");
    }
  };

  const crearLista = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (listaNombre.trim() === "") return;

    try {
      const respuesta = await crearListaApi(
        listaNombre,
        listaDescripcion,
        token,
      );

      if (!respuesta.ok) {
        if (respuesta.status === 409) {
          const error: ErrorRespuestaDTO = await respuesta.json();
          toast.error(error.errores[0].mensaje);
        } else {
          toast.error("No se pudo completar la operación.");
        }

        return;
      }

      const datos: ListaResumenDTO = await respuesta.json();
      setListas((listas) => [datos, ...listas]);

      setListaNombre("");
      setListaDescripcion("");

      setMostrarPanelCrear(false);
    } catch (error) {
      if (error instanceof Error) {
        console.error(error);
        toast.error("No se pudo completar la operación.");
      }
    }
  };

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        type="button"
        className={`${styles.boton} ${colorBoton}`}
        onClick={abrirSelectorEstado}
      >
        <IconoEstado size={20} />
        {libro.estado ? libro.estado : "Quiero leer"}
        <ChevronDown size={20} />
      </button>
      {mostrarDesplegable && (
        <div
          className={`${styles.desplegable} ${
            abrirDerecha ? styles.desplegableDerecha : ""
          }`}
        >
          <div className={styles.panelPrincipal}>
            <span className={styles.tituloLibro}>
              {libro.titulo}-{libro.autor}
            </span>
            <button
              className={`${styles.opcionEstado} ${libro.estado == "Quiero leer" ? styles.opcionSeleccionada : ""}`}
              type="button"
              onClick={() => cambiarEstadoLibro("Quiero leer")}
            >
              <Bookmark size={20} />
              <span>Quiero leer</span>
            </button>
            <button
              className={`${styles.opcionEstado} ${libro.estado == "Leyendo" ? styles.opcionSeleccionada : ""}`}
              type="button"
              onClick={() => cambiarEstadoLibro("Leyendo")}
            >
              <BookOpen size={20} />
              <span>Leyendo</span>
            </button>
            <button
              className={`${styles.opcionEstado} ${libro.estado == "Terminado" ? styles.opcionSeleccionada : ""}`}
              type="button"
              onClick={() => cambiarEstadoLibro("Terminado")}
            >
              <BookCheck size={20} />
              <span>Terminado</span>
            </button>

            {libro.estado != null && (
              <button
                className={styles.opcionEstado}
                type="button"
                onClick={() => quitarEstadoLibro()}
              >
                <Trash2 size={20} />
                <span>Eliminar</span>
              </button>
            )}
            <button
              className={`${styles.opcionEstado} ${styles.opcionLista}`}
              type="button"
              onClick={() => {
                setMostrarListas(true);
                recuperarListas();
              }}
            >
              <span className={styles.contenidoOpcionLista}>
                <List size={20} />
                <span>Añadir a una lista</span>
              </span>

              <ChevronRight size={20} />
            </button>
          </div>

          <div
            className={`${styles.panelListas} ${
              mostrarListas ? styles.abierto : ""
            }`}
          >
            <div className={styles.cabeceraPanelListas}>
              <button
                type="button"
                className={styles.botonRetroceder}
                onClick={() => setMostrarListas(false)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className={styles.botonCrearLista}
                onClick={() => setMostrarPanelCrear(true)}
              >
                <Plus size={20} />
                <span>Crear una lista</span>
              </button>
            </div>
            <input
              type="search"
              placeholder="Filtrar listas..."
              className={styles.filtroListas}
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
            />
            <ul className={styles.listaListas}>
              {listas
                .filter((lista) =>
                  lista.nombre.toLowerCase().includes(filtro.toLowerCase()),
                )
                .map((lista) => {
                  return (
                    <li key={lista.id}>
                      <div className={styles.elementoLista}>
                        <input
                          id={`lista-${lista.id}`}
                          type="checkbox"
                          onChange={(event) =>
                            accionesLibroLista(event.target.checked, lista.id)
                          }
                          checked={lista.contieneLibro}
                        />

                        <label htmlFor={`lista-${lista.id}`}>
                          {lista.nombre}
                        </label>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </div>

          <div
            className={`${styles.panelCrearLista} ${
              mostrarPanelCrear ? styles.abierto : ""
            }`}
          >
            <button
              type="button"
              className={styles.botonRetroceder}
              onClick={() => setMostrarPanelCrear(false)}
            >
              <ChevronLeft size={20} />
            </button>

            <h2>Crear una nueva lista</h2>
            <form className={styles.formularioCrearLista} onSubmit={crearLista}>
              <label htmlFor="nombre">Nombre de la lista</label>
              <input
                id="nombre"
                type="text"
                value={listaNombre}
                onChange={(e) => setListaNombre(e.target.value)}
                required
                minLength={3}
                maxLength={80}
              />
              <label htmlFor="descripcion">Descripcion</label>
              <textarea
                id="descripcion"
                rows={4}
                maxLength={200}
                value={listaDescripcion}
                onChange={(e) => setListaDescripcion(e.target.value)}
              />

              <button type="submit" className={styles.botonGuardarLista}>
                Crear
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BotonEstado;
