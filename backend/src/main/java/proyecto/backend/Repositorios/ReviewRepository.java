package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import proyecto.backend.DTOs.Reviews.*;
import proyecto.backend.Entidades.Libro;
import proyecto.backend.Entidades.Review;
import proyecto.backend.Entidades.Usuario;

import java.time.LocalDate;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

        boolean existsByUsuarioAndLibro(Usuario usuario, Libro libro);

        Review findByUsuarioAndLibro(Usuario usuario, Libro libro);

        @Query("""
                        SELECT new proyecto.backend.DTOs.Reviews.ReviewUsuarioConsulta(r.id,r.puntuacion,r.texto,r.fechaCreacion,count(rl),l.idObra,l.idEdicion,l.titulo,l.autor,l.cover) FROM Review r JOIN Libro l ON r.libro.id=l.id
                        LEFT JOIN ReviewLike rl ON r.id=rl.id.reviewId where r.usuario.id=:idUsuario AND  (:busqueda IS NULL OR LOWER(l.titulo) LIKE LOWER(CONCAT('%', :busqueda, '%'))) GROUP BY r.id
                        """)
        Slice<ReviewUsuarioConsulta> recuperearReviewsUsuarioPaginado(@Param("idUsuario") Long idUsuario,
                        @Param("busqueda") String busqueda, Pageable pageable);

        @Query("SELECT new proyecto.backend.DTOs.Reviews.LibroPuntuacion(r.libro.id,avg(r.puntuacion)) FROM Review r where r.libro.id in (:librosIds) GROUP BY r.libro.id")
        List<LibroPuntuacion> recuperarPuntuacionLibros(@Param("librosIds") List<Long> librosIds);

        @Query("""
                        SELECT new proyecto.backend.DTOs.Reviews.ReviewCompletaConsulta(r.id,r.usuario.nombreUsuario,r.usuario.nombre,p.imagenPerfil,r.texto,r.puntuacion,r.fechaCreacion,r.fechaActualizacion,
                                count(rl)) from Review r  LEFT JOIN ReviewLike rl ON r.id=rl.id.reviewId JOIN PerfilUsuario p ON r.usuario.id=p.idUsuario WHERE r.libro.idObra=:idObra GROUP BY r.id
                        """)
        Slice<ReviewCompletaConsulta> recuperarReviewsLibroPaginado(@Param("idObra") String idObra, Pageable pageable);

        @Query("""
                        SELECT ROUND(AVG(r.puntuacion), 1) from Review r where r.libro.id=:idLibro
                        """)
        Double recuperarPuntuacionLibro(@Param("idLibro") Long idLibro);

        @Query("""
                        SELECT new proyecto.backend.DTOs.Reviews.ReviewCompletaConsulta(r.id,r.usuario.nombreUsuario,r.usuario.nombre,p.imagenPerfil,r.texto,r.puntuacion,r.fechaCreacion,r.fechaActualizacion,
                                count(rl)) from Review r  LEFT JOIN ReviewLike rl ON r.id=rl.id.reviewId  JOIN PerfilUsuario p ON r.usuario.id=p.idUsuario WHERE r.libro.idObra=:idObra AND r.usuario.id=:idUsuario GROUP BY r.id
                        """)
        ReviewCompletaConsulta recuperarLibroUsuarioReview(@Param("idObra") String idObra,
                        @Param("idUsuario") Long idUsuario);

        @Query("""
                         SELECT NEW proyecto.backend.DTOs.Reviews.ReviewPopularDTO(
                             r.id,
                             r.libro.idObra,
                             r.libro.idEdicion,
                             r.libro.titulo,
                             r.libro.fechaPublicacion,
                             r.libro.cover,
                             r.usuario.nombreUsuario,
                             p.imagenPerfil,
                             r.puntuacion,
                             r.texto,
                             COUNT(rl)
                         ) FROM Review r LEFT JOIN ReviewLike rl ON r.id=rl.id.reviewId  JOIN PerfilUsuario p ON r.usuario.id=p.idUsuario
                                WHERE (:fecha IS NULL OR r.fechaCreacion >= :fecha) GROUP BY r.id ORDER BY COUNT(rl) DESC, r.fechaCreacion DESC, r.id ASC
                        """)
        Slice<ReviewPopularDTO> obtenerReviewsPopulares(@Param("fecha") LocalDate fecha, Pageable pageable);

        @Query("""
                            SELECT r.usuario.id, COUNT(r)
                            FROM Review r
                            WHERE r.usuario.id IN :idUsuarios
                            GROUP BY r.usuario.id
                        """)
        List<Object[]> totalReviewsUsuarios(@Param("idUsuarios") List<Long> idUsuarios);

}
