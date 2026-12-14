package proyecto.backend.Servicios;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

import org.springframework.stereotype.Service;
import proyecto.backend.DTOs.Actividad.ActividadDTO;
import proyecto.backend.DTOs.Actividad.ActividadDTOPaginado;
import proyecto.backend.Entidades.Usuario;
import proyecto.backend.Repositorios.ActividadRepository;
import proyecto.backend.Repositorios.SeguimientosRepository;

import java.util.List;

@Service
public class ActividadService {
    ActividadRepository actividadRepository;
    UsuarioService usuarioService;
    SeguimientosRepository seguimientosRepository;

    public ActividadService(ActividadRepository actividadRepository, UsuarioService usuarioService,
            SeguimientosRepository seguimientosRepository) {
        this.actividadRepository = actividadRepository;
        this.usuarioService = usuarioService;
        this.seguimientosRepository = seguimientosRepository;
    }

    public ActividadDTOPaginado recuperarActividades(String usuarioLogin, int pageNumber, int pageSize) {
        Usuario login = usuarioService.buscarUsuarioPorNombre(usuarioLogin);

        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        List<Long> idsSeguidos = seguimientosRepository.recuperarIdsSeguidos(login.getId());
        Slice<ActividadDTO> consulta = actividadRepository.recuperarActividades(idsSeguidos, pageable);
        return new ActividadDTOPaginado(consulta.getContent(), consulta.getNumber(), consulta.isLast());
    }
}
