import { useState } from "react";
import { Star, StarHalf } from "lucide-react";
import styles from "./Puntuacion.module.css";

function Puntuacion({
  puntuacion,
  soloLectura = false,
  cambioPuntuacion,
  size = 24,
}: {
  puntuacion: number | null;
  soloLectura?: boolean;
  cambioPuntuacion?: (puntuacion: number) => void;
  size?: number;
}) {
  const [previsualizacion, setPrevisualizacion] = useState<number | null>(null);

  const puntuacionVisible =
    previsualizacion !== null ? previsualizacion : (puntuacion ?? 0);

  const cambiarPuntuacion = (
    event: React.MouseEvent<HTMLButtonElement>,
    numeroEstrella: number,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const mitad = rect.left + rect.width / 2;
    return event.clientX < mitad ? numeroEstrella - 0.5 : numeroEstrella;
  };

  return (
    <section className={styles.contenedor}>
      <div className={styles.estrellasBase}>
        {Array.from({ length: 5 }, (_, index) => {
          return (
            <Star
              key={index}
              size={size}
              fill="none"
              stroke="#b8aa9a"
              strokeWidth={1.8}
            />
          );
        })}
      </div>
      <div
        className={`${styles.estrellasPrevisualizacion} ${
          soloLectura ? styles.soloLectura : ""
        }`}
        onMouseLeave={() => setPrevisualizacion(null)}
      >
        {Array.from({ length: 5 }, (_, index) => {
          const numeroEstrella = index + 1;

          return (
            <button
              key={index}
              type="button"
              disabled={soloLectura}
              style={{ width: `${size}px`, height: `${size}px` }}
              onMouseMove={(event) =>
                setPrevisualizacion(cambiarPuntuacion(event, numeroEstrella))
              }
              onClick={(event) => {
                const nuevaPuntuacion = cambiarPuntuacion(
                  event,
                  numeroEstrella,
                );
                cambioPuntuacion?.(nuevaPuntuacion);
              }}
            >
              {puntuacionVisible !== null ? (
                puntuacionVisible >= numeroEstrella ? (
                  <Star size={size} fill="#f59e0b" strokeWidth={0} />
                ) : puntuacionVisible >= numeroEstrella - 0.5 ? (
                  <StarHalf size={size} fill="#f59e0b" strokeWidth={0} />
                ) : null
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default Puntuacion;
