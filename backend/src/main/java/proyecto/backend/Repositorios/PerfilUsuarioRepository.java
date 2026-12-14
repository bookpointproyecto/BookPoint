package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import proyecto.backend.Entidades.PerfilUsuario;

import java.time.LocalDateTime;
import java.util.List;

public interface PerfilUsuarioRepository extends JpaRepository<PerfilUsuario, Long> {

    @Query("""
                SELECT
                    p.usuario.id,
                    p.usuario.nombreUsuario,
                    p.usuario.nombre,
                    p.imagenPerfil,
                    COUNT(s)
                FROM PerfilUsuario p
                LEFT JOIN Seguimientos s ON p.usuario.id = s.id.idSeguido
                GROUP BY p.usuario.id, p.usuario.nombreUsuario, p.usuario.nombre, p.imagenPerfil
                ORDER BY COUNT(s) DESC,p.usuario.id ASC
            """)
    List<Object[]> obtenerUsuariosMasSeguidos(Pageable pageable);

    @Query("""
                SELECT
                    p.usuario.id,
                    p.usuario.nombreUsuario,
                    p.usuario.nombre,
                    p.imagenPerfil,
                    COUNT(s)
                FROM PerfilUsuario p
                LEFT JOIN Seguimientos s
                    ON p.usuario.id = s.id.idSeguido
                    AND (:fechaInicio IS NULL OR s.fecha_seguimiento >= :fechaInicio)
                GROUP BY p.usuario.id, p.usuario.nombreUsuario, p.usuario.nombre, p.imagenPerfil
                ORDER BY COUNT(s) DESC, p.usuario.id ASC
            """)
    Slice<Object[]> obtenerUsuariosMasSeguidosPorPeriodo(@Param("fechaInicio") LocalDateTime fechaInicio,
            Pageable pageable);

}
