package proyecto.backend.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;

import proyecto.backend.Entidades.Usuario;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByNombreUsuario(String nombreUsuario);

    boolean existsByNombreUsuario(String nombreUsuario);

}
