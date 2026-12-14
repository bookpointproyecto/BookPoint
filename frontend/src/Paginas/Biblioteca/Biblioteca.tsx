import styles from "./Biblioteca.module.css";
import { useState, useEffect } from "react";
import { useParams, Outlet, NavLink, Link } from "react-router";

import { useAuth } from "../../Contexto/AuthContext";
import { type PerfilCompletoDTO } from "../../Datos/Tipos";
import BotonSeguir from "../../Componentes/Red/BotonSeguir";
import { actualizarSeguimiento } from "../../Servicios/SeguimientoApi";
import { recuperarPerfilNombreUsuario } from "../../Servicios/PerfilApi";

function formatearFecha(fecha: string | null) {
  if (!fecha) return;

  const [anio, mes] = fecha.split("-").map(Number);
  const fechaLocal = new Date(anio, mes - 1, 1);

  const resultado = new Intl.DateTimeFormat("es-ES", {
    month: "long",
    year: "numeric",
  }).format(fechaLocal);

  return resultado.charAt(0).toUpperCase() + resultado.slice(1);
}

function Biblioteca() {
  const contexto = useAuth();

  const { token, usuario } = contexto;
  const { nombreUsuario } = useParams();

  const [perfilCompletoDTO, setPerfilCompletoDTO] =
    useState<PerfilCompletoDTO | null>(null);

  useEffect(() => {
    const recuperarPerfil = async () => {
      if (!nombreUsuario) return;

      try {
        const datos = await recuperarPerfilNombreUsuario(nombreUsuario, token);
        setPerfilCompletoDTO(datos);
      } catch (error) {
        console.error(error);
      }
    };

    recuperarPerfil();
  }, [nombreUsuario, token]);

  const gestionarFollow = async () => {
    if (!nombreUsuario || !token || !perfilCompletoDTO) return;

    const seguir = !perfilCompletoDTO.userFollow;

    try {
      await actualizarSeguimiento(nombreUsuario, token, seguir);

      setPerfilCompletoDTO((datos) =>
        datos ? { ...datos, userFollow: seguir } : datos,
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className={styles.contenedor}>
      <div className={styles.contenido}>
        <header className={styles.cabecera}>
          <div className={styles.perfil}>
            <div className={styles.imagenContenedor}>
              <img
                src={perfilCompletoDTO?.imagenPerfil ?? "/UsuarioIcono.png"}
                alt={`Foto de perfil de ${perfilCompletoDTO?.nombreUsuario ?? ""}`}
                className={styles.imagen}
              />
            </div>

            <div className={styles.datosUsuario}>
              <h1>{perfilCompletoDTO?.nombre || nombreUsuario}</h1>

              <span className={styles.handle}>
                @{perfilCompletoDTO?.nombreUsuario ?? nombreUsuario}
              </span>

              {perfilCompletoDTO?.descripcion && (
                <p className={styles.bio}>{perfilCompletoDTO.descripcion}</p>
              )}

              {perfilCompletoDTO?.fechaRegistro && (
                <span className={styles.fechaRegistro}>
                  Miembro desde{" "}
                  {formatearFecha(perfilCompletoDTO.fechaRegistro)}
                </span>
              )}
            </div>
          </div>

          <div className={styles.columnaDerechaCabecera}>
            {token &&
              usuario?.nombreUsuario !== nombreUsuario &&
              perfilCompletoDTO && (
                <div className={styles.contenedorBotonSeguir}>
                  <BotonSeguir
                    siguiendo={perfilCompletoDTO.userFollow}
                    onClick={gestionarFollow}
                  />
                </div>
              )}

            <div className={styles.estadisticas}>
              <Link
                to={`/biblioteca/${perfilCompletoDTO?.nombreUsuario}/libroFiltros?estado=Terminado`}
                className={styles.estadisticaItem}
              >
                <span className={styles.estadisticaNumero}>
                  {perfilCompletoDTO?.terminados ?? 0}
                </span>
                <span className={styles.estadisticaEtiqueta}>Terminados</span>
              </Link>

              <Link
                to={`/biblioteca/${perfilCompletoDTO?.nombreUsuario}/libroFiltros?estado=Leyendo`}
                className={styles.estadisticaItem}
              >
                <span className={styles.estadisticaNumero}>
                  {perfilCompletoDTO?.leyendo ?? 0}
                </span>
                <span className={styles.estadisticaEtiqueta}>Leyendo</span>
              </Link>

              <Link
                to={`/biblioteca/${perfilCompletoDTO?.nombreUsuario}/libroFiltros?estado=Quiero leer`}
                className={styles.estadisticaItem}
              >
                <span className={styles.estadisticaNumero}>
                  {perfilCompletoDTO?.quieroLeer ?? 0}
                </span>
                <span className={styles.estadisticaEtiqueta}>Quiero leer</span>
              </Link>

              <Link
                to={`/biblioteca/${perfilCompletoDTO?.nombreUsuario}/red?tipo=siguiendo`}
                className={styles.estadisticaItem}
              >
                <span className={styles.estadisticaNumero}>
                  {perfilCompletoDTO?.numeroSiguiendo ?? 0}
                </span>
                <span className={styles.estadisticaEtiqueta}>Siguiendo</span>
              </Link>

              <Link
                to={`/biblioteca/${perfilCompletoDTO?.nombreUsuario}/red?tipo=seguidores`}
                className={styles.estadisticaItem}
              >
                <span className={styles.estadisticaNumero}>
                  {perfilCompletoDTO?.numeroSeguidores ?? 0}
                </span>
                <span className={styles.estadisticaEtiqueta}>Seguidores</span>
              </Link>
            </div>
          </div>
        </header>

        <nav className={styles.navegacion} aria-label="Secciones del perfil">
          <ul className={styles.menu}>
            <li>
              <NavLink
                to="libros"
                className={({ isActive }) =>
                  isActive ? `${styles.enlace} ${styles.activo}` : styles.enlace
                }
              >
                Libros
              </NavLink>
            </li>

            <li>
              <NavLink
                to="listas"
                className={({ isActive }) =>
                  isActive ? `${styles.enlace} ${styles.activo}` : styles.enlace
                }
              >
                Listas
              </NavLink>
            </li>

            <li>
              <NavLink
                to="reviews"
                className={({ isActive }) =>
                  isActive ? `${styles.enlace} ${styles.activo}` : styles.enlace
                }
              >
                Reseñas
              </NavLink>
            </li>

            <li>
              <NavLink
                to="red?tipo=seguidores"
                className={({ isActive }) =>
                  isActive ? `${styles.enlace} ${styles.activo}` : styles.enlace
                }
              >
                Red
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className={styles.contenidoPrincipal}>
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default Biblioteca;
