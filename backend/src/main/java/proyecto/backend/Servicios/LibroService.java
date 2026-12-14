package proyecto.backend.Servicios;

import jakarta.transaction.Transactional;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import proyecto.backend.Clientes.OpenLibraryClient;
import proyecto.backend.DTOs.Api.LibroDetalleDTO;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.DTOs.Inicio.LibroColeccionDTO;
import proyecto.backend.DTOs.React.LibroResumenDTO;
import proyecto.backend.Entidades.BibliotecaUsuario;
import proyecto.backend.Entidades.BibliotecaUsuarioId;
import proyecto.backend.Entidades.Libro;
import proyecto.backend.Entidades.Usuario;

import proyecto.backend.Repositorios.BibliotecaRepository;
import proyecto.backend.Repositorios.LibroRepository;
import proyecto.backend.Repositorios.ReviewRepository;
import proyecto.backend.Repositorios.UsuarioRepository;

import proyecto.backend.Excepciones.RecursoNoEncontradoException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class LibroService {

    LibroRepository libroRepository;

    UsuarioRepository usuarioRepository;
    BibliotecaRepository bibliotecaRepository;
    OpenLibraryClient openLibraryClient;
    ReviewRepository reviewRepository;

    public LibroService(LibroRepository libroRepository, UsuarioRepository usuarioRepository,
            BibliotecaRepository bibliotecaRepository, OpenLibraryClient openLibraryClient,
            ReviewRepository reviewRepository) {
        this.libroRepository = libroRepository;

        this.bibliotecaRepository = bibliotecaRepository;
        this.openLibraryClient = openLibraryClient;
        this.reviewRepository = reviewRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public Libro buscarOCrearLibro(DetalleLibroDTO info) {

        return libroRepository.findByIdObra(info.getIdObra()).orElseGet(() -> {
            Libro nuevo = new Libro(info.getIdObra(), info.getIdEdicion(), info.getTitulo(), info.getAutor(),
                    info.getCover(), info.getDescripcion(), info.getFechaPublicacion(), info.getNumeroPaginas());

            return libroRepository.save(nuevo);
        });
    }

    @Transactional
    public DetalleLibroDTO recuperarDetalles(LibroResumenDTO datos, String idEdicion, String nombreUsuario) {
        Libro libro;
        if (datos != null) {
            libro = libroRepository.findByIdObra(datos.getIdObra()).orElseGet(() -> {
                LibroDetalleDTO datosExtra = openLibraryClient.obtenerDetalleOpenLibrary(datos.getIdObra(),
                        datos.getIdEdicion());

                Libro nuevo = new Libro(datos.getIdObra(), datos.getIdEdicion(), datos.getTitulo(), datos.getAutor(),
                        datos.getCover(), datosExtra.getDescripcion(), datosExtra.getFechaPublicacion(),
                        datosExtra.getNumeroPaginas());

                return libroRepository.save(nuevo);

            });
        } else {
            libro = libroRepository.findByIdEdicion(idEdicion)
                    .orElseThrow(() -> new RecursoNoEncontradoException("El libro no existe"));
        }

        DetalleLibroDTO resultado = new DetalleLibroDTO(libro);
        resultado.setPuntuacion(reviewRepository.recuperarPuntuacionLibro(libro.getId()));

        if (nombreUsuario != null) {
            Optional<Usuario> aux = usuarioRepository.findByNombreUsuario(nombreUsuario);
            if (aux.isPresent()) {
                Usuario usuario = aux.get();

                BibliotecaUsuarioId id = new BibliotecaUsuarioId(usuario.getId(), libro.getId());

                Optional<BibliotecaUsuario> relacion = bibliotecaRepository.findById(id);
                if (relacion.isPresent()) {
                    resultado.setEstado(relacion.get().getEstado());
                    resultado.setFechaIncorporacion(relacion.get().getFechaIncorporacion());
                }

            }
        }

        return resultado;

    }

    public List<LibroColeccionDTO> recuperarLibrosInicio(String tipo) {

        List<LibroColeccionDTO> resultado = switch (tipo) {
        case "masPopulares" -> libroRepository.recuperarLibrosPopulares(PageRequest.of(0, 12));

        case "mejorValorados" -> libroRepository.recuperarLibrosMejorValorados(PageRequest.of(0, 12));

        case "masLeidos" -> libroRepository.recuperarLibrosMasLeidos(PageRequest.of(0, 12));

        default -> throw new IllegalArgumentException("Colección desconocida: " + tipo);
        };

        return resultado;
    }
}
