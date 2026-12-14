import styles from "./BotonFiltrosReviews.module.css";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { type FiltrosReviews } from "../../Datos/Tipos";

function BotonFiltroReviews({
  filtro,
  cambiarFiltro,
}: {
  filtro: FiltrosReviews;
  cambiarFiltro: (filtro: FiltrosReviews) => void;
}) {
  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);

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
      }
    };

    document.addEventListener("pointerdown", detectarClick);

    return () => {
      document.removeEventListener("pointerdown", detectarClick);
    };
  }, [mostrarDesplegable]);

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        type="button"
        className={styles.botonPrincipal}
        onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
      >
        <span>{filtro}</span>

        <ChevronDown size={20} />
      </button>
      {mostrarDesplegable && (
        <div className={styles.desplegable}>
          <button
            type="button"
            className={`${styles.opcion} ${filtro === "Más recientes" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro("Más recientes");
              setMostrarDesplegable(false);
            }}
          >
            <span>Mas recientes</span>
          </button>
          <button
            type="button"
            className={`${styles.opcion} ${filtro === "Más antiguos" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro("Más antiguos");
              setMostrarDesplegable(false);
            }}
          >
            <span>Mas antiguos</span>
          </button>
          <button
            type="button"
            className={`${styles.opcion} ${filtro === "Más valorados" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro("Más valorados");
              setMostrarDesplegable(false);
            }}
          >
            <span>Mas valorados</span>
          </button>
          <button
            type="button"
            className={`${styles.opcion} ${filtro === "Mejor puntuación" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro("Mejor puntuación");
              setMostrarDesplegable(false);
            }}
          >
            <span>Mejor puntuacion</span>
          </button>
        </div>
      )}
    </div>
  );
}
export default BotonFiltroReviews;
