import { createPortal } from "react-dom";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../Contexto/AuthContext";
import { Search, LoaderCircle } from "lucide-react";
import { type LibroResumenDTO, type ListaCompletaDTO } from "../../Datos/Tipos";
import styles from "./ModalBuscarLibro.module.css";
import SinPortada from "../../assets/SinPortada.jpg";
import { toast } from "sonner";
import { buscarLibrosLista } from "../../Servicios/LibrosAPI";
import { agregarLibroListaApi } from "../../Servicios/ListasApi";

function ModalBuscarLibro({
  lista,
  actualizarLista,
  cerrarModal,
}: {
  lista: ListaCompletaDTO | null;
  actualizarLista: () => void;
  cerrarModal: () => void;
}) {
  const [librosBusqueda, setLibrosBusqueda] = useState<LibroResumenDTO[]>([]);

  const [pagina, setPagina] = useState<number>(1);

  const [texto, setTexto] = useState<string>("");

  const [busqueda, setBusqueda] = useState<string>("");

  const [cargando, setCargando] = useState<boolean>(false);

  const contexto = useAuth();

  const { token } = contexto;

  const contenedorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const detectarClick = (event: PointerEvent) => {
      if (
        contenedorRef.current &&
        event.target instanceof Node &&
        !contenedorRef.current.contains(event.target)
      ) {
        cerrarModal();
      }
    };
    document.addEventListener("pointerdown", detectarClick);

    return () => document.removeEventListener("pointerdown", detectarClick);
  }, [cerrarModal]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setBusqueda(texto);
      setPagina(1);
    }, 500);
    return () => clearTimeout(timeout);
  }, [texto]);

  useEffect(() => {
    const controller = new AbortController();
    const buscarLibros = async () => {
      if (!busqueda) {
        setLibrosBusqueda([]);
        setCargando(false);
        return;
      }

      const parametros = new URLSearchParams({
        busqueda,
        pagina: String(pagina),
        limite: String(25),
      });

      setCargando(true);

      try {
        const datos = await buscarLibrosLista(
          lista?.id,
          parametros,
          token,
          controller.signal,
        );
        setLibrosBusqueda(datos);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.log(error);
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    buscarLibros();
    return () => {
      controller.abort();
    };
  }, [busqueda, lista?.id, token, pagina]);

  const guardarLibroLista = async (libro: LibroResumenDTO) => {
    try {
      await agregarLibroListaApi(lista?.id, libro, token);
      actualizarLista();
      toast.success("Libro añadido con exito");
      cerrarModal();
    } catch (error) {
      console.log("Error al guardar el libro", error);
      toast.error("Error al guardar el libro");
    }
  };

  return createPortal(
    <div className={styles.contenedor}>
      <div className={styles.contenido} ref={contenedorRef}>
        <div className={styles.busqueda}>
          {cargando ? (
            <LoaderCircle size={20} className={styles.iconoCarga} />
          ) : (
            <Search size={20} />
          )}
          <input
            type="search"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Buscar libros por titulo..."
          />
        </div>
        <div className={styles.lista}>
          {librosBusqueda.length > 0 ? (
            librosBusqueda.map((libro) => (
              <button
                type="button"
                onClick={() => {
                  localStorage.setItem(
                    `BookPoint:libro:${libro.idEdicion}`,
                    JSON.stringify(libro),
                  );
                  guardarLibroLista(libro);
                }}
                className={styles.itemLista}
                key={libro.idEdicion}
              >
                <img
                  src={libro.cover || SinPortada}
                  alt={`Portada de ${libro.titulo}`}
                />
                <div className={styles.contenidoItem}>
                  <h3>{libro.titulo}</h3>
                  <p>{libro.autor}</p>
                </div>
              </button>
            ))
          ) : !cargando ? (
            <div className={styles.sinContenido}>
              <Search size={20} />
              {busqueda ? (
                <>
                  <span>No se encontraron resultados para</span>
                  <span>"{busqueda}"</span>
                </>
              ) : (
                <>
                  <span>Buscar libros</span>
                  <span>Busca libros por título</span>
                </>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ModalBuscarLibro;
