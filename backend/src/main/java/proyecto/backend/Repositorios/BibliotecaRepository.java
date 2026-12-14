package proyecto.backend.Repositorios;

import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.Entidades.BibliotecaUsuario;
import proyecto.backend.Entidades.BibliotecaUsuarioId;

import org.springframework.data.domain.Pageable;

import java.util.List;

public interface BibliotecaRepository extends JpaRepository<BibliotecaUsuario, BibliotecaUsuarioId> {

        List<BibliotecaUsuario> findById_UsuarioIdAndId_LibroIdIn(Long idUsuario, List<Long> idLibros);

        @Query("SELECT l from BibliotecaUsuario l where l.id.usuarioId=:idUsuario AND l.id.libroId in (:listaIds)")
        List<BibliotecaUsuario> recuperarLibrosBibliotecaUsuario(@Param("idUsuario") Long idUsuario,
                        @Param("listaIds") List<Long> listaIds);

        @Query("""
                        SELECT new proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO(
                            l.idObra,l.idEdicion,l.titulo,l.autor,l.cover,l.descripcion,
                            l.fechaPublicacion,l.numeroPaginas,bLogin.estado,b.fechaIncorporacion,avg(r.puntuacion)
                        )
                        FROM Libro l JOIN BibliotecaUsuario b ON l.id=b.id.libroId AND b.id.usuarioId=:idUsuarioPerfil
                        LEFT JOIN BibliotecaUsuario bLogin ON l.id=bLogin.id.libroId AND bLogin.id.usuarioId=:idUsuarioLogin
                        LEFT JOIN Review r ON l.id=r.libro.id
                        WHERE (:estado IS NULL OR b.estado = :estado)
                        AND (:busqueda IS NULL OR LOWER(l.titulo) LIKE LOWER(CONCAT('%', :busqueda, '%'))
                        OR LOWER(l.autor) LIKE LOWER(CONCAT('%', :busqueda, '%')))
                        GROUP BY l.id
                        """)
        Slice<DetalleLibroDTO> recuperarLibrosPaginados(@Param("idUsuarioPerfil") Long idUsuarioPerfil,
                        @Param("idUsuarioLogin") Long idUsuarioLogin, @Param("busqueda") String busqueda,
                        @Param("estado") String estado, Pageable pageable);

        @Query("""
                        SELECT b.estado, COUNT(b)
                        FROM BibliotecaUsuario b
                        WHERE b.id.usuarioId = :idUsuario
                        GROUP BY b.estado
                            """)
        List<Object[]> contarLibrosPorEstado(Long idUsuario);

        @Query("""
                            SELECT b.id.usuarioId, COUNT(b)
                            FROM BibliotecaUsuario b
                            WHERE b.id.usuarioId IN :idUsuarios
                            GROUP BY b.id.usuarioId
                        """)
        List<Object[]> totalLibrosUsuarios(@Param("idUsuarios") List<Long> idUsuarios);

}
