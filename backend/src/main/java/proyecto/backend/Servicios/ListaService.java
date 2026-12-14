package proyecto.backend.Servicios;

import jakarta.transaction.Transactional;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.JpaSort;
import org.springframework.stereotype.Service;
import proyecto.backend.Clientes.OpenLibraryClient;
import proyecto.backend.DTOs.Api.LibroDetalleDTO;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.DTOs.Listas.*;
import proyecto.backend.DTOs.React.LibroResumenDTO;
import proyecto.backend.DTOs.Reviews.LibroPuntuacion;
import proyecto.backend.Entidades.*;
import proyecto.backend.Excepciones.CampoDuplicadoException;
import proyecto.backend.Excepciones.RecursoNoEncontradoException;
import proyecto.backend.Repositorios.*;

import org.springframework.security.access.AccessDeniedException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ListaService {
    ListaRepository listaRepository;
    ListaLibroRepository listaLibroRepository;
    UsuarioService usuarioService;
    LibroRepository libroRepository;
    LibroService libroService;

    BibliotecaRepository bibliotecaRepository;
    ReviewRepository reviewRepository;
    OpenLibraryClient openLibraryClient;

    public ListaService(ListaRepository listaRepository, ListaLibroRepository listaLibroRepository,
            UsuarioService usuarioService, LibroRepository libroRepository, LibroService libroService,
            BibliotecaRepository bibliotecaRepository, ReviewRepository reviewRepository,
            OpenLibraryClient openLibraryClient) {
        this.listaRepository = listaRepository;
        this.listaLibroRepository = listaLibroRepository;
        this.usuarioService = usuarioService;
        this.libroRepository = libroRepository;
        this.libroService = libroService;
        this.bibliotecaRepository = bibliotecaRepository;
        this.reviewRepository = reviewRepository;
        this.openLibraryClient = openLibraryClient;
    }

    @Transactional
    public ListaResumenDTO crearLista(ListaDTO datos, String nombreUsuario) {

        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        if (listaRepository.existsByUsuarioAndNombreIgnoreCase(usuario, datos.getNombre().trim())) {
            throw new CampoDuplicadoException("nombre", "Ya existe una lista con este nombre");
        }
        Lista lista = new Lista();

        lista.setNombre(datos.getNombre());
        lista.setDescripcion(datos.getDescripcion());
        lista.setUsuario(usuario);
        lista.setFechaCreacion(LocalDateTime.now());

        Lista nueva = listaRepository.save(lista);

        ListaResumenDTO respuesta = new ListaResumenDTO();

        respuesta.setId(nueva.getId());
        respuesta.setNombre(nueva.getNombre());

        return respuesta;
    }

    @Transactional
    public List<ListaResumenDTO> recuperarResumenListas(String idObra, String nombreUsuario) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        List<Lista> listas = listaRepository.findByUsuarioId(usuario.getId());
        Optional<Libro> libroOp = libroRepository.findByIdObra(idObra);
        List<ListaResumenDTO> resultado = new ArrayList<>();
        for (Lista l : listas) {
            ListaResumenDTO a = new ListaResumenDTO();

            a.setId(l.getId());
            a.setNombre(l.getNombre());
            if (libroOp.isPresent()) {
                ListaLibroId id = new ListaLibroId(l.getId(), libroOp.get().getId());
                a.setContieneLibro(listaLibroRepository.existsById(id));
            } else {
                a.setContieneLibro(false);
            }

            resultado.add(a);
        }
        return resultado;
    }

    @Transactional
    public ListaCompletaDTOPaginado recuperarListas(String nombreUsuario, int pageNumber, int pageSize,
            String busqueda) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        Pageable pageable = PageRequest.of(pageNumber, pageSize);

        if (busqueda == null || busqueda.isBlank()) {
            busqueda = null;
        } else {
            busqueda = busqueda.trim();
        }

        Slice<Lista> listas = listaRepository.recuperarListasUsuario(usuario.getId(), busqueda, pageable);

        List<ListaCompletaDTO> listaCompleta = new ArrayList<>();

        for (Lista lista : listas.getContent()) {
            listaCompleta.add(construirListaDTO(lista, usuario.getId()));
        }
        return new ListaCompletaDTOPaginado(listaCompleta, listas.getNumber(), listas.isLast());

    }

    @Transactional
    public void guardarLibroLista(ListaLibroDTO datos, String nombreUsuario) {

        Lista lista = listaRepository.findById(datos.getIdLista())
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));

        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        if (!lista.getUsuario().getId().equals(usuario.getId())) {
            throw new AccessDeniedException("No tienes acceso a esta lista");
        }

        Libro libro = libroService.buscarOCrearLibro(datos.getDetalleLibro());

        ListaLibroId id = new ListaLibroId(lista.getId(), libro.getId());

        if (!listaLibroRepository.existsById(id)) {
            ListaLibro nuevo = new ListaLibro(id, lista, libro, LocalDate.now());
            listaLibroRepository.save(nuevo);
        }

    }

    @Transactional
    public ListaLibrosDTOPaginado recuperarLista(Long id, String nombreUsuario, int pageNumber, int pageSize,
            String sortField, String sortDir, String busqueda, String usuarioLogin) {

        Lista lista = listaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));

        Usuario usuarioPerfil = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        if (!lista.getUsuario().getId().equals(usuarioPerfil.getId())) {
            throw new RecursoNoEncontradoException("La lista no existe");
        }

        if (busqueda == null || busqueda.isBlank()) {
            busqueda = null;
        } else {
            busqueda = busqueda.trim();
        }

        if (sortDir == null || sortDir.isBlank()) {
            throw new IllegalArgumentException("Dirección de ordenación no válida");
        }

        if (sortField == null || sortField.isBlank()) {
            throw new IllegalArgumentException("Campo de ordenación no válido");
        }

        Sort.Direction direccion = switch (sortDir.toUpperCase()) {
        case "ASC" -> Sort.Direction.ASC;
        case "DESC" -> Sort.Direction.DESC;
        default -> throw new IllegalArgumentException("Dirección de ordenación no válida");
        };
        Sort sort = switch (sortField) {
        case "Autor" -> Sort.by(direccion, "l.autor").and(Sort.by(direccion, "l.id"));

        case "Titulo" -> Sort.by(direccion, "l.titulo").and(Sort.by(direccion, "l.id"));

        case "FechaPublicacion" -> Sort.by(direccion, "l.fechaPublicacion").and(Sort.by(direccion, "l.id"));

        case "FechaIncorporacion" -> Sort.by(direccion, "ll.fechaIncorporacion").and(Sort.by(direccion, "ll.id"));

        case "Puntuacion" -> JpaSort.unsafe(direccion, "AVG(r.puntuacion)").and(Sort.by(direccion, "l.id"));

        default -> throw new IllegalArgumentException("Campo de ordenación no válido");
        };

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);

        Long idUsuarioLogin = null;
        if (usuarioLogin != null && !usuarioLogin.isBlank()) {
            idUsuarioLogin = usuarioService.buscarUsuarioPorNombre(usuarioLogin).getId();
        }
        Slice<DetalleLibroDTO> slice = listaLibroRepository.recuperarLibrosListaPaginados(idUsuarioLogin, lista.getId(),
                busqueda, pageable);

        ListaCompletaDTO listaCompletaDTO = new ListaCompletaDTO(lista.getId(), lista.getNombre(),
                lista.getDescripcion(), lista.getFechaCreacion(), slice.getContent());
        return new ListaLibrosDTOPaginado(listaCompletaDTO, slice.getNumber(), slice.isLast());
    }

    private ListaCompletaDTO construirListaDTO(Lista lista, Long idUsuario) {

        ListaCompletaDTO nuevo = new ListaCompletaDTO();

        nuevo.setId(lista.getId());
        nuevo.setNombre(lista.getNombre());
        nuevo.setDescripcion(lista.getDescripcion());
        nuevo.setFechaCreacion(lista.getFechaCreacion());

        List<Libro> listaLibros = listaLibroRepository.findLibrosByListaId(lista.getId());

        List<Long> ids = new ArrayList<>();

        for (Libro libro : listaLibros) {
            ids.add(libro.getId());
        }

        List<BibliotecaUsuario> librosEstado = new ArrayList<>();
        List<LibroPuntuacion> puntuaciones = new ArrayList<>();

        if (!ids.isEmpty()) {
            librosEstado = bibliotecaRepository.recuperarLibrosBibliotecaUsuario(idUsuario, ids);

            puntuaciones = reviewRepository.recuperarPuntuacionLibros(ids);
        }

        List<DetalleLibroDTO> resultado = new ArrayList<>();

        for (Libro libro : listaLibros) {

            DetalleLibroDTO lbt = new DetalleLibroDTO();

            lbt.setTitulo(libro.getTitulo());
            lbt.setAutor(libro.getAutor());
            lbt.setCover(libro.getCover());
            lbt.setDescripcion(libro.getDescripcion());
            lbt.setIdObra(libro.getIdObra());
            lbt.setIdEdicion(libro.getIdEdicion());
            lbt.setNumeroPaginas(libro.getNumeroPaginas());
            lbt.setFechaPublicacion(libro.getFechaPublicacion());

            for (BibliotecaUsuario b : librosEstado) {
                if (b.getId().getLibroId().equals(libro.getId())) {
                    lbt.setEstado(b.getEstado());
                    lbt.setFechaIncorporacion(b.getFechaIncorporacion());
                    break;
                }
            }

            for (LibroPuntuacion p : puntuaciones) {
                if (p.getIdLibro().equals(libro.getId())) {
                    lbt.setPuntuacion(p.getPromedioPuntacion());
                    break;
                }
            }

            resultado.add(lbt);
        }

        nuevo.setLibros(resultado);

        return nuevo;
    }

    public void borrarLista(Long idLista, String nombreUsuario) {
        Lista lista = listaRepository.findById(idLista)
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        if (!lista.getUsuario().getId().equals(usuario.getId())) {
            throw new AccessDeniedException("No tiene acceso a esa lista");
        }

        listaRepository.delete(lista);
    }

    @Transactional
    public void eliminarLibroLista(Long idLista, String idLibro, String nombreUsuario) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        Lista lista = listaRepository.findById(idLista)
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));

        if (!lista.getUsuario().getId().equals(usuario.getId())) {
            throw new AccessDeniedException("No tiene acceso a esa lista");
        }

        Libro libro = libroRepository.findByIdObra(idLibro)
                .orElseThrow(() -> new RecursoNoEncontradoException("El libro no existe"));

        ListaLibroId id = new ListaLibroId(lista.getId(), libro.getId());

        ListaLibro listaLibro = listaLibroRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("El libro no existe en la lista"));

        listaLibroRepository.delete(listaLibro);
    }

    @Transactional
    public void modificarLista(Long id, ListaDTO datos, String nombreUsuario) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        Lista lista = listaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));

        if (!lista.getUsuario().getId().equals(usuario.getId())) {
            throw new AccessDeniedException("No tiene acceso a esa lista");
        }

        lista.setNombre(datos.getNombre());
        lista.setDescripcion(datos.getDescripcion());
        listaRepository.save(lista);
    }

    @Transactional
    public void guardarLibroListaModal(LibroResumenDTO info, Long idLista, String nombreUsuario) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        Optional<Libro> libroOptional = libroRepository.findByIdObra(info.getIdObra());

        Lista lista = listaRepository.findById(idLista)
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));

        if (!lista.getUsuario().getNombreUsuario().equals(nombreUsuario)) {
            throw new AccessDeniedException("No tiene acceso a esa lista");
        }

        Libro libro = null;
        if (libroOptional.isEmpty()) {
            LibroDetalleDTO libroDetalleDTO = openLibraryClient.obtenerDetalleOpenLibrary(info.getIdObra(),
                    info.getIdEdicion());
            libro = new Libro(info.getIdObra(), info.getIdEdicion(), info.getTitulo(), info.getAutor(), info.getCover(),
                    libroDetalleDTO.getDescripcion(), libroDetalleDTO.getFechaPublicacion(),
                    libroDetalleDTO.getNumeroPaginas());
            libroRepository.save(libro);
        } else {
            libro = libroOptional.get();
        }

        ListaLibroId id = new ListaLibroId(idLista, libro.getId());
        if (!listaLibroRepository.existsById(id)) {

            ListaLibro nuevo = new ListaLibro(id, lista, libro, LocalDate.now());
            listaLibroRepository.save(nuevo);
        }

    }

    public ListaDTO recuperarInformacionLista(Long idLista, String username) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(username);
        Lista lista = listaRepository.findById(idLista)
                .orElseThrow(() -> new RecursoNoEncontradoException("La lista no existe"));
        if (!lista.getUsuario().getId().equals(usuario.getId())) {
            throw new AccessDeniedException("No tiene acceso a esa lista");
        }

        return new ListaDTO(lista.getNombre(), lista.getDescripcion());

    }
}
