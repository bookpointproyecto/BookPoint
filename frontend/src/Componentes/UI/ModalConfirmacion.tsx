import { createPortal } from "react-dom";
import styles from "./ModalConfirmacion.module.css";

type Props = {
  abierto: boolean;
  titulo: string;
  mensaje: string;
  onCancelar: () => void;
  onConfirmar: () => void | Promise<void>;
  textoConfirmar?: string;
};

function ModalConfirmacion({
  abierto,
  titulo,
  mensaje,
  onCancelar,
  onConfirmar,
  textoConfirmar = "Eliminar",
}: Props) {
  if (!abierto) return null;

  return createPortal(
    <div className={styles.contenedor}>
      <div className={styles.contenido}>
        <div className={styles.cabecera}>
          <h2>{titulo}</h2>
          <p>{mensaje}</p>
        </div>

        <div className={styles.opciones}>
          <button
            type="button"
            className={`${styles.boton} ${styles.botonCancelar}`}
            onClick={onCancelar}
          >
            <span>Cancelar</span>
          </button>

          <button
            type="button"
            className={`${styles.boton} ${styles.botonEliminar}`}
            onClick={onConfirmar}
          >
            <span>{textoConfirmar}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ModalConfirmacion;
