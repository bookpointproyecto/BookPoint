import { Link } from "react-router";
import { type DetalleLibroDTO, type EstadoLibro } from "../../Datos/Tipos";
import SinPortada from "../../assets/SinPortada.jpg";
import BotonEstado from "../UI/BotonEstado";
import Puntuacion from "../UI/Puntuacion";
import { X } from "lucide-react";
import styles from "./TarjetaLibroEstado.module.css";

function TarjetaLibroEstado({
  libro,
  tarjetaBorrar,
  actualizarEstadoLibro,
  eliminarLibroLista,
  mostrarIncorporacion = true,
}: {
  libro: DetalleLibroDTO;
  tarjetaBorrar: boolean;
  actualizarEstadoLibro: (estado: EstadoLibro | null) => void;
  eliminarLibroLista?: (libro: DetalleLibroDTO) => void;
  mostrarIncorporacion?: boolean;
}) {
  return (
    <div className={styles.tarjetaEstado}>
      <Link
        to={`/detalle/${libro.idEdicion}`}
        onClick={() =>
          localStorage.setItem(
            `BookPoint:libro:${libro.idEdicion}`,
            JSON.stringify(libro),
          )
        }
        className={styles.portada}
      >
        <img
          src={libro.cover || SinPortada}
          alt={`Portada del libro ${libro.titulo}`}
        />
      </Link>

      <div className={styles.informacion}>
        <div className={styles.cabecera}>
          <div className={styles.tituloAutor}>
            <Link
              to={`/detalle/${libro.idEdicion}`}
              onClick={() =>
                localStorage.setItem(
                  `BookPoint:libro:${libro.idEdicion}`,
                  JSON.stringify(libro),
                )
              }
            >
              <span>{libro.titulo}</span>
            </Link>

            <span>{libro.autor}</span>
          </div>

          {eliminarLibroLista && tarjetaBorrar && (
            <button
              className={styles.botonEliminar}
              type="button"
              onClick={() => {
                eliminarLibroLista(libro);
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className={styles.puntuacion}>
          <Puntuacion
            puntuacion={libro.puntuacion ?? 0}
            soloLectura={true}
            size={15}
          />
        </div>

        {mostrarIncorporacion && libro.fechaIncorporacion && (
          <span className={styles.fechaIncorporacion}>
            Añadido el {libro.fechaIncorporacion}
          </span>
        )}

        <div className={styles.contenido}>
          <div className={styles.fechaPaginas}>
            <span>{libro.fechaPublicacion}</span>
            {libro.numeroPaginas && (
              <>
                <span>·</span>
                <span>{libro.numeroPaginas} páginas</span>
              </>
            )}
          </div>

          <BotonEstado
            libro={libro}
            actualizarEstadoLibro={actualizarEstadoLibro}
          />
        </div>
      </div>
    </div>
  );
}

export default TarjetaLibroEstado;
