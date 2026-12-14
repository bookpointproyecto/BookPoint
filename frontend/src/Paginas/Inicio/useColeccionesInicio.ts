import { useState, useEffect } from "react";
import { type LibroColeccionDTO } from "../../Datos/Tipos";
import { recuperarColeccionesInicio } from "../../Servicios/ColeccionesApi";

export function useColeccionesInicio() {
  const [masPopulares, setMasPopulares] = useState<LibroColeccionDTO[]>([]);
  const [mejorValorados, setMejorValorados] = useState<LibroColeccionDTO[]>([]);
  const [masLeidos, setMasLeidos] = useState<LibroColeccionDTO[]>([]);

  useEffect(() => {
    const cargarColecciones = async () => {
      try {
        const datos = await recuperarColeccionesInicio();

        setMasPopulares(datos.masPopulares);
        setMejorValorados(datos.mejorValorados);
        setMasLeidos(datos.masLeidos);
      } catch (error) {
        if (error instanceof Error) {
          console.error(error.message);
        } else {
          console.error("No se pudieron recuperar las colecciones");
        }
      }
    };

    cargarColecciones();
  }, []);

  return {
    masPopulares,
    mejorValorados,
    masLeidos,
  };
}
