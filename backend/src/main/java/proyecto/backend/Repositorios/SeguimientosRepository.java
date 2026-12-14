package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import proyecto.backend.DTOs.Follows.UsuarioSeguimientoDTO;
import proyecto.backend.Entidades.Seguimientos;
import proyecto.backend.Entidades.SeguimientosId;

import java.util.List;

public interface SeguimientosRepository extends JpaRepository<Seguimientos, SeguimientosId> {

        @Query("""
                        SELECT COUNT(s)
                        FROM Seguimientos s
                        WHERE s.id.idSeguido = :idUsuario
                           """)
        Long contarSeguidores(Long idUsuario);

        @Query("""
                        SELECT COUNT(s)
                        FROM Seguimientos s
                        WHERE s.id.idSeguidor = :idUsuario
                        """)
        Long contarSiguiendo(Long idUsuario);

        @Query("""
                            SELECT new proyecto.backend.DTOs.Follows.UsuarioSeguimientoDTO(seguido.nombreUsuario,seguido.nombre,p.imagenPerfil,false) FROM
                                Seguimientos s JOIN Usuario seguidor ON s.id.idSeguidor=seguidor.id JOIN Usuario seguido ON s.id.idSeguido=seguido.id
                                JOIN PerfilUsuario p ON seguido.id=p.idUsuario WHERE seguidor.nombreUsuario=:nombreUsuario ORDER BY seguido.nombreUsuario ASC

                        """)
        Slice<UsuarioSeguimientoDTO> recuperarSiguiendo(String nombreUsuario, Pageable pageable);

        @Query("""
                            SELECT new proyecto.backend.DTOs.Follows.UsuarioSeguimientoDTO(seguidor.nombreUsuario,seguidor.nombre,p.imagenPerfil,false) FROM
                                Seguimientos s JOIN Usuario seguido ON s.id.idSeguido=seguido.id JOIN Usuario seguidor ON s.id.idSeguidor=seguidor.id
                                JOIN PerfilUsuario p ON seguidor.id=p.idUsuario WHERE seguido.nombreUsuario=:nombreUsuario ORDER BY seguidor.nombreUsuario ASC
                        """)
        Slice<UsuarioSeguimientoDTO> recuperarSeguidores(String nombreUsuario, Pageable pageable);

        @Query("""
                            SELECT seguido.nombreUsuario
                            FROM Seguimientos s
                            JOIN Usuario seguido ON s.id.idSeguido = seguido.id
                            WHERE s.id.idSeguidor = :idUsuario
                        """)
        List<String> recuperarNombreSeguidos(@Param("idUsuario") Long idUsuario);

        @Query("""
                            SELECT seguido.id
                            FROM Seguimientos s
                            JOIN Usuario seguido ON s.id.idSeguido = seguido.id
                            WHERE s.id.idSeguidor = :idUsuario
                        """)
        List<Long> recuperarIdsSeguidos(@Param("idUsuario") Long idUsuario);

}