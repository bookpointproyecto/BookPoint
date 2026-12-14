import { useState } from "react";
import styles from "./BotonSeguir.module.css";

type BotonSeguirProps = {
  siguiendo: boolean;
  onClick: () => void;
};

function BotonSeguir({ siguiendo, onClick }: BotonSeguirProps) {
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      className={`${styles.boton} ${siguiendo ? styles.siguiendo : ""}`}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {!siguiendo ? "Seguir" : hover ? "Dejar de seguir" : "Siguiendo"}
    </button>
  );
}

export default BotonSeguir;
