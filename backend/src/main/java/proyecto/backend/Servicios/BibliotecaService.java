package proyecto.backend.Servicios;

import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.JpaSort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTOPaginado;
import proyecto.backend.DTOs.Colecciones.ColeccionDTO;
import proyecto.backend.DTOs.Colecciones.ColeccionDTOPaginado;
import proyecto.backend.DTOs.Perfil.PerfilCompletoDTO;
import proyecto.backend.Entidades.*;
import proyecto.backend.Excepciones.RecursoNoEncontradoException;
import proyecto.backend.Repositorios.ActividadRepository;
import proyecto.backend.Repositorios.BibliotecaRepository;
import proyecto.backend.Repositorios.LibroRepository;
import proyecto.backend.Repositorios.UsuarioRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BibliotecaService {

    private final BibliotecaRepository bibliotecaRepository;
    private final UsuarioService usuarioService;

    private final LibroRepository libroRepository;
    private final ActividadRepository actividadRepository;
    private final UsuarioRepository usuarioRepository;

    public BibliotecaService(BibliotecaRepository bibliotecaRepository, UsuarioService usuarioService,
            UsuarioRepository usuarioRepository, LibroRepository libroRepository,
            ActividadRepository actividadRepository) {

        this.bibliotecaRepository = bibliotecaRepository;
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;

        this.libroRepository = libroRepository;
        this.actividadRepository = actividadRepository;
    }

    @Transactional
    public void guardarEnBiblioteca(DetalleLibroDTO info, String nombreUsuario) {

        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        Libro libro = libroRepository.findByIdObra(info.getIdObra())
                .orElseThrow(() -> new RecursoNoEncontradoException("El libro no existe"));

        BibliotecaUsuarioId id = new BibliotecaUsuarioId(usuario.getId(), libro.getId());

        BibliotecaUsuario relacion = bibliotecaRepository.findById(id)
                .orElseGet(() -> new BibliotecaUsuario(id, info.getEstado(), LocalDate.now(), LocalDate.now()));

        relacion.setEstado(info.getEstado());
        relacion.setFechaActualizacion(LocalDate.now());

        bibliotecaRepository.save(relacion);

        Actividad actividad = new Actividad();
        actividad.setEstado(info.getEstado());
        actividad.setFechaActividad(LocalDateTime.now());
        actividad.setLibro(libro);
        actividad.setTipo("nuevoEstado");
        actividad.setUsuario(usuario);
        actividadRepository.save(actividad);

    }

    @Transactional
    public DetalleLibroDTOPaginado buscarLibrosBibliotecaUsuario(String nombreUsuario, String usuarioLogin,
            String busqueda, String estado, int pageNumber, int pageSize, String sortField, String sortDir) {
        Usuario usuarioPerfil = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        if (estado == null || estado.isBlank() || estado.equalsIgnoreCase("Todos")) {
            estado = null;
        }

        if (busqueda == null || busqueda.isBlank()) {
            busqueda = null;
        } else {
            busqueda = busqueda.trim();
        }

        Sort.Direction direccion = switch (sortDir.toUpperCase()) {
        case "ASC" -> Sort.Direction.ASC;
        case "DESC" -> Sort.Direction.DESC;
        default -> throw new IllegalArgumentException("Dirección de ordenación no válida");
        };
        Sort sort = switch (sortField) {
        case "Autor" -> Sort.by(direccion, "autor").and(Sort.by(direccion, "l.id"));

        case "Titulo" -> Sort.by(direccion, "titulo").and(Sort.by(direccion, "l.id"));

        case "FechaPublicacion" -> Sort.by(direccion, "fechaPublicacion").and(Sort.by(direccion, "l.id"));

        case "FechaIncorporacion" -> Sort.by(direccion, "b.fechaIncorporacion").and(Sort.by(direccion, "l.id"));

        case "Puntuacion" -> JpaSort.unsafe(direccion, "AVG(r.puntuacion)").and(Sort.by(direccion, "l.id"));

        default -> throw new IllegalArgumentException("Campo de ordenación no válido");
        };

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);

        Long idUsuarioLogin = null;

        if (usuarioLogin != null && !usuarioLogin.isBlank()) {
            idUsuarioLogin = usuarioService.buscarUsuarioPorNombre(usuarioLogin).getId();
        }

        Slice<DetalleLibroDTO> slice = bibliotecaRepository.recuperarLibrosPaginados(usuarioPerfil.getId(),
                idUsuarioLogin, busqueda, estado, pageable);
        return new DetalleLibroDTOPaginado(slice.getContent(), slice.getNumber(), slice.isLast());
    }

    @Transactional
    public void eliminarLibroBiblioteca(String idLibro, String username) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(username);
        Libro libro = libroRepository.findByIdObra(idLibro)
                .orElseThrow(() -> new RecursoNoEncontradoException("El libro no existe"));
        BibliotecaUsuarioId id = new BibliotecaUsuarioId(usuario.getId(), libro.getId());
        BibliotecaUsuario bibliotecaUsuario = bibliotecaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe el libro en la biblioteca"));
        bibliotecaRepository.delete(bibliotecaUsuario);
    }

    @Transactional
    public ColeccionDTOPaginado recuperarColeccion(String tipo, int pageNumber, int pageSize, String periodo,
            String nombreUsuario) {
        Optional<Usuario> usuarioOP = usuarioRepository.findByNombreUsuario(nombreUsuario);

        LocalDate fechaFin = LocalDate.now();

        LocalDate fechaInicio = switch (periodo) {
        case "Ultimo mes" -> fechaFin.minusMonths(1);
        case "3 meses" -> fechaFin.minusMonths(3);
        case "1 año" -> fechaFin.minusYears(1);
        default -> null;
        };

        Slice<ColeccionDTO> slice = switch (tipo) {
        case "masPopulares" -> libroRepository.recuperarMasPopulares(fechaInicio, fechaFin,
                PageRequest.of(pageNumber, pageSize));
        case "masValorados" -> libroRepository.recuperarMejorValorados(fechaInicio, fechaFin,
                PageRequest.of(pageNumber, pageSize));
        case "masLeidos" -> libroRepository.recuperarMasLeidos(fechaInicio, fechaFin,
                PageRequest.of(pageNumber, pageSize));
        default -> throw new IllegalArgumentException("Colección desconocida");

        };
        List<ColeccionDTO> resultado = slice.getContent();
        List<Long> idsLibros = new ArrayList<>();

        for (ColeccionDTO libro : resultado) {
            idsLibros.add(libro.getIdLibro());
        }
        if (usuarioOP.isPresent() && !idsLibros.isEmpty()) {

            List<BibliotecaUsuario> bibliotecas = bibliotecaRepository
                    .findById_UsuarioIdAndId_LibroIdIn(usuarioOP.get().getId(), idsLibros);

            for (ColeccionDTO c : resultado) {

                for (BibliotecaUsuario biblioteca : bibliotecas) {

                    if (biblioteca.getId().getLibroId().equals(c.getIdLibro())) {

                        c.setEstadoUsuario(biblioteca.getEstado());
                        c.setFechaIncorporacion(biblioteca.getFechaIncorporacion());

                        break;
                    }
                }
            }
        }
        return new ColeccionDTOPaginado(resultado, slice.getNumber(), slice.isLast());

    }

    public PerfilCompletoDTO recuperarEstadisticasLibros(Long idUsuario) {
        PerfilCompletoDTO dto = new PerfilCompletoDTO();
        List<Object[]> resultado = bibliotecaRepository.contarLibrosPorEstado(idUsuario);
        for (Object[] res : resultado) {
            String estado = (String) res[0];
            Long cantidad = (Long) res[1];

            switch (estado) {
            case "Quiero leer" -> dto.setQuieroLeer(cantidad);
            case "Leyendo" -> dto.setLeyendo(cantidad);
            case "Terminado" -> dto.setTerminados(cantidad);
            }
        }
        return dto;
    }
}
