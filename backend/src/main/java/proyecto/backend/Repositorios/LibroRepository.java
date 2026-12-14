package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import proyecto.backend.DTOs.Colecciones.ColeccionDTO;
import proyecto.backend.DTOs.Inicio.LibroColeccionDTO;
import proyecto.backend.Entidades.Libro;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface LibroRepository extends JpaRepository<Libro, Long> {
    Optional<Libro> findByIdObra(String idObra);

    Optional<Libro> findByIdEdicion(String idEdicion);

    boolean existsByIdObra(String idObra);

    @Query("""
            SELECT new proyecto.backend.DTOs.Inicio.LibroColeccionDTO(
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                COUNT(DISTINCT b.id.usuarioId)
            )
            FROM Libro l
            JOIN BibliotecaUsuario b ON l.id = b.id.libroId
            GROUP BY l.id, l.idObra, l.idEdicion, l.titulo, l.autor, l.cover
            ORDER BY COUNT(DISTINCT b.id.usuarioId) DESC, l.titulo ASC, l.id ASC
            """)
    List<LibroColeccionDTO> recuperarLibrosPopulares(Pageable pageable);

    @Query("""
            SELECT new proyecto.backend.DTOs.Inicio.LibroColeccionDTO(
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                COUNT(DISTINCT b.id.usuarioId)
            )
            FROM Libro l
            JOIN BibliotecaUsuario b ON l.id = b.id.libroId
            WHERE b.estado='Terminado'
            GROUP BY l.id, l.idObra, l.idEdicion, l.titulo, l.autor, l.cover
            ORDER BY COUNT(DISTINCT b.id.usuarioId) DESC, l.titulo ASC, l.id ASC
            """)
    List<LibroColeccionDTO> recuperarLibrosMasLeidos(Pageable pageable);

    @Query("""
            SELECT new proyecto.backend.DTOs.Inicio.LibroColeccionDTO(
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                avg(r.puntuacion)
            )
            FROM Libro l
            JOIN Review r ON l.id = r.libro.id
            GROUP BY l.id, l.idObra, l.idEdicion, l.titulo, l.autor, l.cover
            HAVING COUNT(r.id) >= 3
            ORDER BY
                AVG(r.puntuacion) DESC,
                COUNT(r.id) DESC,
                l.titulo ASC,
                l.id ASC
            """)
    List<LibroColeccionDTO> recuperarLibrosMejorValorados(Pageable pageable);

    @Query("""
            SELECT new proyecto.backend.DTOs.Colecciones.ColeccionDTO(
                l.id,
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                l.descripcion,
                l.fechaPublicacion,
                l.numeroPaginas,
                AVG(r.puntuacion),
                COUNT(DISTINCT bu.id.usuarioId)
            )
            FROM Libro l
            JOIN BibliotecaUsuario bu ON l.id = bu.id.libroId
            LEFT JOIN Review r ON r.libro.id = l.id
            WHERE (:fechaInicio IS NULL OR bu.fechaIncorporacion >= :fechaInicio)
              AND (:fechaFin IS NULL OR bu.fechaIncorporacion <= :fechaFin)
            GROUP BY
                l.id,
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                l.descripcion,
                l.fechaPublicacion,
                l.numeroPaginas
            ORDER BY
                COUNT(DISTINCT bu.id.usuarioId) DESC,
                l.titulo ASC,
                l.id ASC
            """)
    Slice<ColeccionDTO> recuperarMasPopulares(@Param("fechaInicio") LocalDate fechaInicio,
            @Param("fechaFin") LocalDate fechaFin, Pageable pageable);

    @Query("""
            SELECT new proyecto.backend.DTOs.Colecciones.ColeccionDTO(
                l.id,
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                l.descripcion,
                l.fechaPublicacion,
                l.numeroPaginas,
                AVG(r.puntuacion),
                COUNT(r.id)
            )
            FROM Libro l
            JOIN Review r ON r.libro.id = l.id
            WHERE (:fechaInicio IS NULL OR r.fechaCreacion >= :fechaInicio)
              AND (:fechaFin IS NULL OR r.fechaCreacion <= :fechaFin)
            GROUP BY
                l.id,
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                l.descripcion,
                l.fechaPublicacion,
                l.numeroPaginas
            HAVING COUNT(r.id) >= 3
            ORDER BY
                AVG(r.puntuacion) DESC,
                COUNT(r.id) DESC,
                l.titulo ASC,
                l.id ASC
            """)
    Slice<ColeccionDTO> recuperarMejorValorados(@Param("fechaInicio") LocalDate fechaInicio,
            @Param("fechaFin") LocalDate fechaFin, Pageable pageable);

    @Query("""
            SELECT new proyecto.backend.DTOs.Colecciones.ColeccionDTO(
                l.id,
                l.idObra,
                l.idEdicion,
                l.titulo,
                l.autor,
                l.cover,
                l.descripcion,
                l.fechaPublicacion,
                l.numeroPaginas,
                AVG(r.puntuacion),
                COUNT(DISTINCT b.id.usuarioId)
            )
            FROM Libro l
            JOIN BibliotecaUsuario b ON l.id = b.id.libroId
            LEFT JOIN Review r ON r.libro.id = l.id
            WHERE b.estado = 'Terminado'
            AND (:fechaInicio IS NULL OR b.fechaActualizacion >= :fechaInicio)
            AND (:fechaFin IS NULL OR b.fechaActualizacion <= :fechaFin)
            GROUP BY l.id, l.idObra, l.idEdicion, l.titulo, l.autor,
                     l.cover, l.descripcion, l.fechaPublicacion, l.numeroPaginas
            ORDER BY COUNT(DISTINCT b.id.usuarioId) DESC, l.titulo ASC, l.id ASC
            """)
    Slice<ColeccionDTO> recuperarMasLeidos(@Param("fechaInicio") LocalDate fechaInicio,
            @Param("fechaFin") LocalDate fechaFin, Pageable pageable);

}
