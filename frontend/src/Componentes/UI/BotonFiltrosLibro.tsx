import styles from "./BotonFiltrosLibro.module.css";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  ArrowUpAZ,
  ArrowDownAZ,
  ArrowUp01,
  ArrowDown10,
  Check,
} from "lucide-react";
import { type tipoOrdenacion, type FiltroEstado } from "../../Datos/Tipos";

function BotonFiltro({
  filtros,
  cambiarFiltro,
}: {
  filtros: {
    estado?: FiltroEstado;
    ordenacion: tipoOrdenacion;
    direccion: "ASC" | "DESC";
  };
  cambiarFiltro: (filtro: {
    estado?: FiltroEstado;
    ordenacion: tipoOrdenacion;
    direccion: "ASC" | "DESC";
  }) => void;
}) {
  const contenedorRef = useRef<HTMLDivElement>(null);

  const [mostrarDesplegable, setMostrarDesplegable] = useState<boolean>(false);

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

  const obtenerIconoOrdenacion = (
    ordenacion: tipoOrdenacion,
    direccion: "ASC" | "DESC",
  ) => {
    switch (ordenacion) {
      case "Autor":
      case "Titulo":
        return direccion === "ASC" ? (
          <ArrowUpAZ size={20} />
        ) : (
          <ArrowDownAZ size={20} />
        );

      case "Puntuacion":
      case "FechaPublicacion":
      case "FechaIncorporacion":
        return direccion === "ASC" ? (
          <ArrowUp01 size={20} />
        ) : (
          <ArrowDown10 size={20} />
        );
    }
  };

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        type="button"
        className={styles.botonPrincipal}
        onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
      >
        {obtenerIconoOrdenacion(filtros.ordenacion, filtros.direccion)}
        <span>{filtros.ordenacion}</span>

        <ChevronDown size={20} />
      </button>
      {mostrarDesplegable && (
        <div className={styles.desplegable}>
          <button
            type="button"
            className={`${styles.opcion} ${filtros.ordenacion === "Autor" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro(
                filtros.ordenacion === "Autor"
                  ? {
                      ...filtros,
                      direccion: filtros.direccion === "ASC" ? "DESC" : "ASC",
                    }
                  : { ...filtros, direccion: "ASC", ordenacion: "Autor" },
              );
              setMostrarDesplegable(false);
            }}
          >
            <div className={styles.contenidoOpcion}>
              <Check
                size={20}
                className={`${styles.iconoSeleccion} ${filtros.ordenacion === "Autor" ? styles.visible : ""}`}
              />

              <span>Autor</span>
            </div>

            {filtros.ordenacion === "Autor" ? (
              filtros.direccion === "ASC" ? (
                <ArrowUpAZ size={20} />
              ) : (
                <ArrowDownAZ size={20} />
              )
            ) : (
              <ArrowUpAZ size={20} />
            )}
          </button>

          <button
            type="button"
            className={`${styles.opcion} ${filtros.ordenacion === "Puntuacion" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro(
                filtros.ordenacion === "Puntuacion"
                  ? {
                      ...filtros,
                      direccion: filtros.direccion === "ASC" ? "DESC" : "ASC",
                    }
                  : { ...filtros, direccion: "DESC", ordenacion: "Puntuacion" },
              );
              setMostrarDesplegable(false);
            }}
          >
            <div className={styles.contenidoOpcion}>
              <Check
                size={20}
                className={`${styles.iconoSeleccion} ${filtros.ordenacion === "Puntuacion" ? styles.visible : ""}`}
              />

              <span>Puntuación</span>
            </div>

            {filtros.ordenacion === "Puntuacion" ? (
              filtros.direccion === "ASC" ? (
                <ArrowUp01 size={20} />
              ) : (
                <ArrowDown10 size={20} />
              )
            ) : (
              <ArrowDown10 size={20} />
            )}
          </button>

          <button
            type="button"
            className={`${styles.opcion} ${filtros.ordenacion === "FechaPublicacion" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro(
                filtros.ordenacion === "FechaPublicacion"
                  ? {
                      ...filtros,
                      direccion: filtros.direccion === "ASC" ? "DESC" : "ASC",
                    }
                  : {
                      ...filtros,
                      direccion: "ASC",
                      ordenacion: "FechaPublicacion",
                    },
              );
              setMostrarDesplegable(false);
            }}
          >
            <div className={styles.contenidoOpcion}>
              <Check
                size={20}
                className={`${styles.iconoSeleccion} ${filtros.ordenacion === "FechaPublicacion" ? styles.visible : ""}`}
              />

              <span>Fecha de publicación</span>
            </div>

            {filtros.ordenacion === "FechaPublicacion" ? (
              filtros.direccion === "ASC" ? (
                <ArrowUp01 size={20} />
              ) : (
                <ArrowDown10 size={20} />
              )
            ) : (
              <ArrowDown10 size={20} />
            )}
          </button>

          <button
            type="button"
            className={`${styles.opcion} ${filtros.ordenacion === "FechaIncorporacion" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro(
                filtros.ordenacion === "FechaIncorporacion"
                  ? {
                      ...filtros,
                      direccion: filtros.direccion === "ASC" ? "DESC" : "ASC",
                    }
                  : {
                      ...filtros,
                      direccion: "DESC",
                      ordenacion: "FechaIncorporacion",
                    },
              );
              setMostrarDesplegable(false);
            }}
          >
            <div className={styles.contenidoOpcion}>
              {" "}
              <Check
                size={20}
                className={`${styles.iconoSeleccion} ${filtros.ordenacion === "FechaIncorporacion" ? styles.visible : ""}`}
              />
              <span>Fecha de incorporación</span>
            </div>

            {filtros.ordenacion === "FechaIncorporacion" ? (
              filtros.direccion === "ASC" ? (
                <ArrowUp01 size={20} />
              ) : (
                <ArrowDown10 size={20} />
              )
            ) : (
              <ArrowDown10 size={20} />
            )}
          </button>

          <button
            type="button"
            className={`${styles.opcion} ${filtros.ordenacion === "Titulo" ? styles.seleccionado : ""} `}
            onClick={() => {
              cambiarFiltro(
                filtros.ordenacion === "Titulo"
                  ? {
                      ...filtros,
                      direccion: filtros.direccion === "ASC" ? "DESC" : "ASC",
                    }
                  : { ...filtros, direccion: "ASC", ordenacion: "Titulo" },
              );
              setMostrarDesplegable(false);
            }}
          >
            <div className={styles.contenidoOpcion}>
              {" "}
              <Check
                size={20}
                className={`${styles.iconoSeleccion} ${filtros.ordenacion === "Titulo" ? styles.visible : ""}`}
              />
              <span>Título</span>
            </div>

            {filtros.ordenacion === "Titulo" ? (
              filtros.direccion === "ASC" ? (
                <ArrowUpAZ size={20} />
              ) : (
                <ArrowDownAZ size={20} />
              )
            ) : (
              <ArrowUpAZ size={20} />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
export default BotonFiltro;
