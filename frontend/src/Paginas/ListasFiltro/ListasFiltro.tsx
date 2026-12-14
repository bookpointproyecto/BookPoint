import styles from "./ListasFiltro.module.css";

import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { Trash, Search, Ellipsis, Pencil, LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import { type DetalleLibroDTO, type EstadoLibro } from "../../Datos/Tipos";
import { useAuth } from "../../Contexto/AuthContext";
import useListasFiltro from "./useListasFiltro";
import {
  eliminarListaApi,
  eliminarLibroListaApi,
} from "../../Servicios/ListasApi";

import TarjetaLibroEstado from "../../Componentes/Tarjetas/TarjetaLibroEstado";
import BotonFiltro from "../../Componentes/UI/BotonFiltrosLibro";
import ModalConfirmacion from "../../Componentes/UI/ModalConfirmacion";
import ModalBuscarLibro from "../../Componentes/UI/ModalBuscarLibro";

function ListasFiltro() {
  const { id } = useParams();
  const { nombreUsuario } = useParams();

  const navigate = useNavigate();

  const contexto = useAuth();
  const token = contexto?.token;
  const usuario = contexto?.usuario;

  const {
    lista,
    setLista,
    cargando,
    filtroBuscar,
    setFiltroBuscar,
    busquedaAplicada,
    cargandoMas,
    elementoFinalRef,
    filtros,
    cambiarFiltro,
    actualizarLista,
  } = useListasFiltro(id, nombreUsuario, token);

  if (!contexto) {
    throw new Error("No se pudo recuperar el token");
  }

  const [mostrarModal, setMostrarModal] = useState<boolean>(false);

  const [libroEliminar, setLibroEliminar] = useState<DetalleLibroDTO | null>(
    null,
  );

  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);

  const [modalBuscarLibros, setModalBuscarLibros] = useState<boolean>(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detectarClick = (event: PointerEvent) => {
      if (
        menuRef.current &&
        event.target instanceof Node &&
        !menuRef.current.contains(event.target)
      ) {
        setMostrarDesplegable(false);
      }
    };

    document.addEventListener("pointerdown", detectarClick);
    return () => document.removeEventListener("pointerdown", detectarClick);
  }, []);

  const perfilPropio = Boolean(
    token && usuario?.nombreUsuario === nombreUsuario,
  );

  const eliminarLista = async () => {
    try {
      const respuestaCorrecta = await eliminarListaApi(id, token);

      if (!respuestaCorrecta) {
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

  const eliminarLibroLista = async () => {
    try {
      if (!lista || !libroEliminar) return;

      const respuesta = await eliminarLibroListaApi(
        lista.id,
        libroEliminar.idObra,
        token,
      );

      if (!respuesta.ok) {
        toast.error("No se pudo eliminar el libro de la lista.");
        return;
      }

      setLista((anterior) => {
        if (!anterior) return null;

        return {
          ...anterior,
          libros: anterior.libros.filter(
            (libro) => libro.idObra !== libroEliminar.idObra,
          ),
        };
      });

      setLibroEliminar(null);

      toast.success("Libro eliminado de la lista.");
    } catch (error) {
      console.error("Error al eliminar el libro:", error);
      toast.error("No se pudo eliminar el libro de la lista.");
    }
  };

  const actualizarEstadoLibro = (
    libro: DetalleLibroDTO,
    estado: EstadoLibro | null,
  ) => {
    setLista((listaActual) => {
      if (!listaActual) return null;

      return {
        ...listaActual,
        libros: listaActual.libros.map((li) =>
          li.idObra === libro.idObra ? { ...li, estado: estado } : li,
        ),
      };
    });
  };

  return (
    <main className={styles.contenedor}>
      <div className={styles.cabecera}>
        <div className={styles.informacionLista}>
          <h1>{lista?.nombre}</h1>
          <p>{lista?.descripcion}</p>
        </div>

        {token && usuario?.nombreUsuario === nombreUsuario && (
          <div className={styles.acciones}>
            <div className={styles.contenedorMenu} ref={menuRef}>
              <button
                className={styles.botonMenu}
                type="button"
                onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
              >
                <Ellipsis size={20} />
              </button>

              {mostrarDesplegable && (
                <div className={styles.menuDesplegable}>
                  <Link
                    to={`/biblioteca/${nombreUsuario}/formularioLista/${lista?.id}`}
                    onClick={() => setMostrarDesplegable(false)}
                  >
                    <Pencil size={20} />
                    <span>Editar lista</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setMostrarDesplegable(false);
                      setMostrarModal(true);
                    }}
                  >
                    <Trash size={20} />
                    <span>Eliminar lista</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              className={styles.botonAnadir}
              onClick={() => setModalBuscarLibros(true)}
            >
              <span>Añadir libro</span>
            </button>
          </div>
        )}
      </div>

      <div className={styles.filtros}>
        <BotonFiltro filtros={filtros} cambiarFiltro={cambiarFiltro} />

        <div className={styles.busqueda}>
          <Search size={20} />
          <input
            type="search"
            placeholder="Buscar por autor o por título"
            value={filtroBuscar}
            onChange={(event) => setFiltroBuscar(event.target.value)}
          />
        </div>
      </div>

      <div className={styles.contenedorLibros}>
        {cargando ? (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        ) : lista?.libros.length != 0 ? (
          <ul className={styles.listaLibros}>
            {lista?.libros.map((libro) => (
              <li key={libro.idObra}>
                <TarjetaLibroEstado
                  libro={libro}
                  tarjetaBorrar={perfilPropio}
                  actualizarEstadoLibro={(estado) =>
                    actualizarEstadoLibro(libro, estado)
                  }
                  eliminarLibroLista={(libro) => setLibroEliminar(libro)}
                />
              </li>
            ))}
          </ul>
        ) : busquedaAplicada ? (
          <p>No se encontraron resultados para "{busquedaAplicada}"</p>
        ) : (
          <p>
            {perfilPropio
              ? "Todavía no has añadido ningún libro a esta lista."
              : `${nombreUsuario} todavía no ha añadido ningún libro a esta lista.`}
          </p>
        )}
      </div>

      <ModalConfirmacion
        abierto={mostrarModal}
        titulo={`Eliminar lista ${lista?.nombre}`}
        mensaje="¿Estás seguro de que quieres eliminar esta lista?"
        onCancelar={() => setMostrarModal(false)}
        onConfirmar={eliminarLista}
      />

      <ModalConfirmacion
        abierto={libroEliminar !== null}
        titulo={`Eliminar ${libroEliminar?.titulo} de la lista`}
        mensaje="¿Estás seguro de que quieres eliminar este libro de la lista?"
        onCancelar={() => setLibroEliminar(null)}
        onConfirmar={eliminarLibroLista}
      />

      {modalBuscarLibros && (
        <ModalBuscarLibro
          lista={lista}
          actualizarLista={actualizarLista}
          cerrarModal={() => setModalBuscarLibros(false)}
        />
      )}

      <div ref={elementoFinalRef}>
        {cargandoMas && (
          <LoaderCircle size={54} className={styles.iconoCarga} />
        )}
      </div>
    </main>
  );
}

export default ListasFiltro;
