package proyecto.backend.Servicios;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import proyecto.backend.DTOs.Follows.UsuarioSeguimientoDTOPaginado;
import proyecto.backend.DTOs.Follows.UsuarioSeguimientoDTO;
import proyecto.backend.Entidades.Seguimientos;
import proyecto.backend.Entidades.SeguimientosId;
import proyecto.backend.Entidades.Usuario;
import proyecto.backend.Repositorios.SeguimientosRepository;

import proyecto.backend.Excepciones.RecursoNoEncontradoException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SeguimientosService {

    UsuarioService usuarioService;
    SeguimientosRepository seguimientosRepository;

    public SeguimientosService(UsuarioService usuarioService, SeguimientosRepository seguimientosRepository) {
        this.usuarioService = usuarioService;
        this.seguimientosRepository = seguimientosRepository;
    }

    public void borrarFollow(String nombreUsuario, String usuarioLogin) {

        Usuario seguidor = usuarioService.buscarUsuarioPorNombre(usuarioLogin);
        Usuario seguido = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        SeguimientosId id = new SeguimientosId(seguidor.getId(), seguido.getId());
        Seguimientos follow = seguimientosRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException(("No sigues a este usuario")));

        seguimientosRepository.delete(follow);

    }

    public void crearFollow(String nombreUsuario, String usuarioLogin) {
        if (nombreUsuario.equals(usuarioLogin)) {
            throw new IllegalArgumentException("No puedes seguirte a ti mismo");
        }
        Usuario seguidor = usuarioService.buscarUsuarioPorNombre(usuarioLogin);
        Usuario seguido = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        SeguimientosId id = new SeguimientosId(seguidor.getId(), seguido.getId());

        if (seguimientosRepository.existsById(id)) {
            return;
        }

        Seguimientos follow = new Seguimientos(id, LocalDateTime.now());

        seguimientosRepository.save(follow);
    }

    public UsuarioSeguimientoDTOPaginado recuperarUsuariosSeguimiento(String nombreUsuario, String tipo, int pageNumber,
            int pageSize, String usuarioLogin) {

        if (!"seguidores".equals(tipo) && !"siguiendo".equals(tipo)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tipo de seguimiento no válido");
        }

        usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        Slice<UsuarioSeguimientoDTO> slice = null;

        if (tipo.equals("seguidores")) {
            slice = seguimientosRepository.recuperarSeguidores(nombreUsuario, pageable);
        } else {
            slice = seguimientosRepository.recuperarSiguiendo(nombreUsuario, pageable);
        }

        if (!usuarioLogin.isBlank()) {
            Usuario login = usuarioService.buscarUsuarioPorNombre(usuarioLogin);
            List<String> nombreUsuarioSeguidos = seguimientosRepository.recuperarNombreSeguidos(login.getId());
            for (UsuarioSeguimientoDTO usd : slice.getContent()) {
                for (String nombreUsuarioSeguido : nombreUsuarioSeguidos) {
                    if (usd.getNombreUsuario().equals(nombreUsuarioSeguido)) {
                        usd.setUserFollow(true);
                    }
                }
            }

        }

        return new UsuarioSeguimientoDTOPaginado(slice.getContent(), slice.getNumber(), slice.isLast());

    }
}
