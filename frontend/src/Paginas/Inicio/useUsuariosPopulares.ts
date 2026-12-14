import { useEffect, useState } from "react";
import { obtenerLectoresPopulares } from "../../Servicios/PerfilApi";
import { type UsuarioPopularDTO } from "../../Datos/Tipos";

export function useUsuariosPopulares() {
  const [usuariosPopulares, setUsuariosPopulares] = useState<
    UsuarioPopularDTO[]
  >([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const cargar = async () => {
      try {
        const datos = await obtenerLectoresPopulares(controller.signal);
        if (controller.signal.aborted) return;

        setUsuariosPopulares(datos);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    cargar();

    return () => controller.abort();
  }, []);

  return { usuariosPopulares, cargando };
}
