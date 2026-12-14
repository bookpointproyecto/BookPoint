import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { type FiltrosLibros } from "../Explorar/SeccionGeneros";
import styles from "./PanelOrdenacion.module.css";

type PanelFiltrosProps = {
  filtros: FiltrosLibros;
  cambiarOrden: (orden: FiltrosLibros["orden"]) => void;
};

const opcionesOrden: {
  nombre: string;
  sort: FiltrosLibros["orden"];
}[] = [
  { nombre: "Mejor valorados", sort: "rating" },
  { nombre: "Más recientes", sort: "new" },
  { nombre: "Más antiguos", sort: "old" },
  { nombre: "Título: A-Z", sort: "title" },
];

function PanelOrdenacion({ filtros, cambiarOrden }: PanelFiltrosProps) {
  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);
  const contenedorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detectarClick = (e: PointerEvent) => {
      if (
        contenedorRef.current &&
        e.target instanceof Node &&
        !contenedorRef.current.contains(e.target)
      ) {
        setMostrarDesplegable(false);
      }
    };

    document.addEventListener("pointerdown", detectarClick);

    return () => {
      document.removeEventListener("pointerdown", detectarClick);
    };
  }, [mostrarDesplegable]);

  const etiquetaActual =
    opcionesOrden.find((opcion) => opcion.sort === filtros.orden)?.nombre ??
    "Mejor valorados";

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        type="button"
        className={styles.botonPrincipal}
        onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
      >
        <span>{etiquetaActual}</span>
        <ChevronDown size={20} />
      </button>

      {mostrarDesplegable && (
        <div className={styles.desplegable}>
          {opcionesOrden.map((opcion) => (
            <button
              key={opcion.sort}
              type="button"
              className={`${styles.opcion} ${
                filtros.orden === opcion.sort ? styles.seleccionado : ""
              }`}
              onClick={() => {
                cambiarOrden(opcion.sort);
                setMostrarDesplegable(false);
              }}
            >
              <span>{opcion.nombre}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default PanelOrdenacion;
