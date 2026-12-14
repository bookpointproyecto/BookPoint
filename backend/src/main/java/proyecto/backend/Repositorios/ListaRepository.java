package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import proyecto.backend.Entidades.Lista;
import proyecto.backend.Entidades.Usuario;

import java.util.List;

public interface ListaRepository extends JpaRepository<Lista, Long> {
    List<Lista> findByUsuarioId(Long usuarioId);

    @Query("""
            SELECT l FROM Lista l WHERE l.usuario.id = :idUsuario AND (:busqueda IS NULL
            OR LOWER(l.nombre) LIKE LOWER(CONCAT('%', :busqueda, '%')) ) ORDER BY l.nombre ASC""")
    Slice<Lista> recuperarListasUsuario(@Param("idUsuario") Long idUsuario, @Param("busqueda") String busqueda,
            Pageable pageable);

    boolean existsByUsuarioAndNombreIgnoreCase(Usuario usuario, String nombre);

}
