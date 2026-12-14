package proyecto.backend.Servicios;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import proyecto.backend.Entidades.PerfilUsuario;
import proyecto.backend.Entidades.Usuario;
import proyecto.backend.Excepciones.RecursoNoEncontradoException;
import proyecto.backend.Excepciones.UsuarioExisteException;
import proyecto.backend.Repositorios.PerfilUsuarioRepository;
import proyecto.backend.Repositorios.UsuarioRepository;

import java.time.LocalDate;
import java.util.Optional;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final PerfilUsuarioRepository perfilUsuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder,
            PerfilUsuarioRepository perfilUsuarioRepository) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.perfilUsuarioRepository = perfilUsuarioRepository;
    }

    @Transactional
    public void registrarUsuario(String nombreUsuario, String nombre, String password) {

        if (usuarioRepository.existsByNombreUsuario(nombreUsuario)) {
            throw new UsuarioExisteException();
        }

        String passwordHash = passwordEncoder.encode(password);

        Usuario usuario = new Usuario(nombreUsuario, nombre, passwordHash, LocalDate.now());

        Usuario usuarioGuardado = usuarioRepository.save(usuario);

        PerfilUsuario perfil = new PerfilUsuario();
        perfil.setUsuario(usuarioGuardado);
        perfil.setImagenPerfil(null);

        perfilUsuarioRepository.save(perfil);

    }

    public Usuario buscarUsuarioPorNombre(String nombre) {
        return usuarioRepository.findByNombreUsuario(nombre)
                .orElseThrow(() -> new RecursoNoEncontradoException("El usuario no existe"));
    }

    public void borrarCuenta(String nombreUsuario) {
        Usuario usuario = usuarioRepository.findByNombreUsuario(nombreUsuario)
                .orElseThrow(() -> new RecursoNoEncontradoException("El usuario no existe"));
        usuarioRepository.delete(usuario);
    }
}
