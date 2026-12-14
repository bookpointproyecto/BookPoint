package proyecto.backend.Servicios;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.JpaSort;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import proyecto.backend.DTOs.React.LibroResumenDTO;
import proyecto.backend.DTOs.Reviews.*;
import proyecto.backend.Entidades.*;
import proyecto.backend.Excepciones.RecursoNoEncontradoException;
import proyecto.backend.Repositorios.ActividadRepository;
import proyecto.backend.Repositorios.ReviewRepository;
import proyecto.backend.Repositorios.ReviewLikeRepository;
import proyecto.backend.Repositorios.UsuarioRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ReviewService {

    ReviewRepository reviewRepository;
    UsuarioService usuarioService;
    UsuarioRepository usuarioRepository;
    LibroService libroService;

    ActividadRepository actividadRepository;
    ReviewLikeRepository reviewLikeRepository;

    public ReviewService(ReviewRepository reviewRepository, UsuarioService usuarioService,
            UsuarioRepository usuarioRepository, LibroService libroService, ReviewLikeRepository reviewLikeRepository,
            ActividadRepository actividadRepository) {
        this.reviewRepository = reviewRepository;
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;
        this.libroService = libroService;

        this.actividadRepository = actividadRepository;
        this.reviewLikeRepository = reviewLikeRepository;
    }

    public ReviewCompletaDTOPaginado recuperarReviewsLibro(String idObra, int pageNumber, int pageSize,
            String sortField, String nombreUsuario) {

        Optional<Usuario> usuario = usuarioRepository.findByNombreUsuario(nombreUsuario);

        Sort sort = switch (sortField) {
        case "Más recientes" -> Sort.by(Sort.Direction.DESC, "fechaCreacion");

        case "Más antiguos" -> Sort.by(Sort.Direction.ASC, "fechaCreacion");

        case "Más valorados" -> JpaSort.unsafe(Sort.Direction.DESC, "COUNT(rl)");

        case "Mejor puntuación" -> Sort.by(Sort.Direction.DESC, "puntuacion");

        default -> Sort.by(Sort.Direction.DESC, "fechaCreacion");
        };

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);
        Slice<ReviewCompletaConsulta> slice = reviewRepository.recuperarReviewsLibroPaginado(idObra, pageable);

        ReviewCompletaDTO miReview = null;
        List<Long> idsReviewsUsuario = new ArrayList<>();

        if (usuario.isPresent()) {

            idsReviewsUsuario = reviewLikeRepository.recuperarIdsReviewsConLike(usuario.get().getId());

            ReviewCompletaConsulta miReviewConsulta = reviewRepository.recuperarLibroUsuarioReview(idObra,
                    usuario.get().getId());

            if (miReviewConsulta != null) {
                miReview = new ReviewCompletaDTO();
                miReview.setId(miReviewConsulta.getId());
                miReview.setTexto(miReviewConsulta.getTexto());
                miReview.setNombreUsuario(miReviewConsulta.getNombreUsuario());
                miReview.setNombre(miReviewConsulta.getNombre());
                miReview.setPuntuacion(miReviewConsulta.getPuntuacion());
                miReview.setImagenPerfil(miReviewConsulta.getImagenPerfil());
                miReview.setFechaActualizacion(miReviewConsulta.getFechaActualizacion());
                miReview.setFechaCreacion(miReviewConsulta.getFechaCreacion());
                miReview.setNumeroLikes(miReviewConsulta.getNumeroLikes());
            }
        }

        List<ReviewCompletaDTO> contenido = new ArrayList<>();
        for (ReviewCompletaConsulta r : slice.getContent()) {
            ReviewCompletaDTO rrd = new ReviewCompletaDTO();
            rrd.setId(r.getId());
            rrd.setTexto(r.getTexto());
            rrd.setNombreUsuario(r.getNombreUsuario());
            rrd.setNombre(r.getNombre());
            rrd.setPuntuacion(r.getPuntuacion());
            rrd.setImagenPerfil(r.getImagenPerfil());
            rrd.setFechaActualizacion(r.getFechaActualizacion());
            rrd.setFechaCreacion(r.getFechaCreacion());
            rrd.setNumeroLikes(r.getNumeroLikes());
            for (Long id : idsReviewsUsuario) {
                if (id.equals(rrd.getId())) {
                    rrd.setUsuarioLike(true);
                    break;
                }
            }

            if (usuario.isEmpty() || !rrd.getNombreUsuario().equals(usuario.get().getNombreUsuario())) {
                contenido.add(rrd);
            }

        }

        return new ReviewCompletaDTOPaginado(contenido, miReview, slice.getNumber(), slice.isLast());

    }

    public ReviewCompletaDTO guardarReview(ReviewDTO datos, String nombreUsuario) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        Libro libro = libroService.buscarOCrearLibro(datos.getLibro());
        Review review;
        if (reviewRepository.existsByUsuarioAndLibro(usuario, libro)) {
            review = reviewRepository.findByUsuarioAndLibro(usuario, libro);
            review.setPuntuacion(datos.getPuntuacion());
            review.setTexto(datos.getTexto());
            review.setFechaActualizacion(LocalDate.now());
        } else {
            review = new Review(libro, usuario, datos.getTexto(), datos.getPuntuacion(), LocalDate.now(), null

            );
        }

        Review reviewNuevo = reviewRepository.save(review);
        Long likes = reviewLikeRepository.recuperarLikesReview(review.getId());

        Actividad actividad = new Actividad();
        actividad.setFechaActividad(LocalDateTime.now());
        actividad.setTextoReview(reviewNuevo.getTexto());
        actividad.setPuntuacion(reviewNuevo.getPuntuacion());
        actividad.setUsuario(usuario);
        actividad.setLibro(libro);
        actividad.setTipo("nuevaReview");
        actividadRepository.save(actividad);

        return new ReviewCompletaDTO(reviewNuevo.getId(), false, likes, reviewNuevo.getFechaActualizacion(),
                reviewNuevo.getFechaCreacion(), reviewNuevo.getPuntuacion(), reviewNuevo.getTexto(), null,
                usuario.getNombreUsuario(), usuario.getNombre());

    }

    public void eliminarReview(Long idReview, String nombreUsuario) {
        Review review = reviewRepository.findById(idReview)
                .orElseThrow(() -> new RecursoNoEncontradoException("La review no existe"));

        if (!review.getUsuario().getNombreUsuario().equals(nombreUsuario)) {
            throw new AccessDeniedException("No tienes permiso para eliminar esta reseña");
        }

        reviewRepository.delete(review);
    }

    @Transactional(readOnly = true)
    public ReviewUsuarioDTOPaginado recuperarReviewsUsuario(String usuarioLogin, String nombreUsuario, int pageNumber,
            int pageSize, String sortField, String busqueda) {

        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        if (busqueda.isBlank()) {
            busqueda = null;
        } else {
            busqueda = busqueda.trim();
        }

        Sort sort = switch (sortField) {
        case "Más recientes" -> Sort.by(Sort.Direction.DESC, "fechaCreacion");

        case "Más antiguos" -> Sort.by(Sort.Direction.ASC, "fechaCreacion");

        case "Más valorados" -> JpaSort.unsafe(Sort.Direction.DESC, "COUNT(rl)");

        case "Mejor puntuación" -> Sort.by(Sort.Direction.DESC, "puntuacion");

        default -> Sort.by(Sort.Direction.DESC, "fechaCreacion");
        };

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);
        Slice<ReviewUsuarioConsulta> slice = reviewRepository.recuperearReviewsUsuarioPaginado(usuario.getId(),
                busqueda, pageable);
        List<ReviewUsuarioDTO> reviews = new ArrayList<>();
        for (ReviewUsuarioConsulta r : slice.getContent()) {
            ReviewUsuarioDTO rud = new ReviewUsuarioDTO();
            rud.setId(r.getId());
            rud.setFechaCreacion(r.getFechaCreacion());
            rud.setTexto(r.getTexto());
            rud.setPuntuacion(r.getPuntuacion());
            rud.setFechaCreacion(r.getFechaCreacion());
            rud.setNumeroLikes(r.getNumeroLikes());

            LibroResumenDTO libro = new LibroResumenDTO(r.getIdObra(), r.getIdEdicion(), r.getTitulo(), r.getAutor(),
                    r.getCover());
            rud.setLibro(libro);
            reviews.add(rud);

        }
        return new ReviewUsuarioDTOPaginado(reviews, slice.getNumber(), slice.isLast());

    }

    public ReviewPopularDTOPaginado recuperarReviewsPopulares(int pageNumber, int pageSize, String periodo) {

        LocalDate fechaFin = LocalDate.now();
        LocalDate fecha = switch (periodo) {
        case "Ultimo mes" -> fechaFin.minusMonths(1);
        case "3 meses" -> fechaFin.minusMonths(3);
        case "1 año" -> fechaFin.minusYears(1);
        default -> null;
        };

        Pageable pageable = PageRequest.of(pageNumber, pageSize);

        Slice<ReviewPopularDTO> datos = reviewRepository.obtenerReviewsPopulares(fecha, pageable);

        return new ReviewPopularDTOPaginado(datos.getContent(), datos.getNumber(), datos.isLast());
    }
}
