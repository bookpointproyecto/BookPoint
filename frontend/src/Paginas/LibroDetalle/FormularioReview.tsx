import styles from "./FormularioReview.module.css";
import Puntuacion from "../../Componentes/UI/Puntuacion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { DetalleLibroDTO } from "../../Datos/Tipos";
import { useAuth } from "../../Contexto/AuthContext";
import { type ReviewDTO } from "../../Datos/Tipos";

function FormularioReview({
  libro,
  editarReview,
  miReview,
  modificarMiReview,
}: {
  libro: DetalleLibroDTO;
  editarReview?: (valor: boolean) => void;
  miReview: ReviewDTO | null;
  modificarMiReview: (valor: ReviewDTO) => void;
}) {
  const [textoReview, setTextoReview] = useState<string>("");
  const [puntuacionPulsada, setPuntuacionPulsada] = useState<number | null>(
    null,
  );

  const navigate = useNavigate();

  useEffect(() => {
    const rellenarCampos = () => {
      if (!miReview) return;
      setTextoReview(miReview.texto ? miReview.texto : "");
      setPuntuacionPulsada(miReview.puntuacion);
    };
    rellenarCampos();
  }, [miReview]);

  const contexto = useAuth();

  const { token, datosPerfil } = contexto;

  const guardarReview = async () => {
    if (!token) navigate("/login");
    if (!puntuacionPulsada) return;
    try {
      const respuesta = await fetch("/api/reviews/guardar", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          libro: libro,
          texto: textoReview,
          puntuacion: puntuacionPulsada,
        }),
      });

      if (!respuesta.ok) {
        throw new Error("Error al guardar la review");
      }

      const dato: ReviewDTO = await respuesta.json();
      modificarMiReview(dato);
      editarReview?.(false);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      } else {
        console.log("Error al guardar la reseña");
      }
    }
  };

  return (
    <section className={styles.contenedor}>
      <h3 className={styles.titulo}>Añade una reseña</h3>
      <div className={styles.contenido}>
        <img
          src={datosPerfil?.imagenPerfil ?? "/UsuarioIcono.png"}
          alt="Imagen de usuario"
        />
        <Puntuacion
          puntuacion={puntuacionPulsada}
          soloLectura={false}
          cambioPuntuacion={setPuntuacionPulsada}
          size={20}
        />
      </div>
      <div
        className={`${styles.extension} ${puntuacionPulsada ? styles.extendido : ""}`}
      >
        <textarea
          className={styles.texto}
          value={textoReview}
          onChange={(e) => setTextoReview(e.target.value)}
          rows={5}
          placeholder="Escribe tu reseña..."
        />
        <div className={styles.acciones}>
          <button
            className={styles.botonCancelar}
            type="button"
            onClick={() => {
              setPuntuacionPulsada(null);
              setTextoReview("");
              editarReview?.(false);
            }}
          >
            Cancelar
          </button>
          <button
            className={styles.botonPublicar}
            type="button"
            onClick={() => guardarReview()}
          >
            Publicar reseña
          </button>
        </div>
      </div>
    </section>
  );
}

export default FormularioReview;
