package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import proyecto.backend.DTOs.Actividad.ActividadDTO;
import proyecto.backend.Entidades.Actividad;

import java.util.List;

public interface ActividadRepository extends JpaRepository<Actividad, Long> {

    @Query("""
                SELECT new proyecto.backend.DTOs.Actividad.ActividadDTO(
                    a.id,
                    u.nombre,
                    u.nombreUsuario,
                    p.imagenPerfil,
                    l.idEdicion,
                    l.cover,
                    l.titulo,
                    l.autor,
                    a.tipo,
                    a.estado,
                    a.puntuacion,
                    a.textoReview,
                    a.fechaActividad
                )
                FROM Actividad a
                JOIN a.usuario u
                JOIN a.libro l
                LEFT JOIN PerfilUsuario p ON p.usuario = u
                WHERE u.id in (:idsSeguidos)
                ORDER BY a.fechaActividad DESC
            """)
    Slice<ActividadDTO> recuperarActividades(@Param("idsSeguidos") List<Long> idsSeguidos, Pageable pageable);
}
