package proyecto.backend.Repositorios;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.Entidades.Libro;
import proyecto.backend.Entidades.ListaLibro;
import proyecto.backend.Entidades.ListaLibroId;

import java.util.List;

public interface ListaLibroRepository extends JpaRepository<ListaLibro, ListaLibroId> {

        @Query("SELECT ll.libro FROM ListaLibro ll WHERE ll.lista.id = :idLista")
        List<Libro> findLibrosByListaId(@Param("idLista") Long idLista);

        @Query("""
                        SELECT new proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO(l.idObra,l.idEdicion,l.titulo,l.autor,l.cover,l.descripcion,
                        l.fechaPublicacion,l.numeroPaginas,b.estado,ll.fechaIncorporacion,avg(r.puntuacion)) FROM Libro l JOIN ListaLibro ll ON l.id=ll.libro.id LEFT JOIN BibliotecaUsuario b ON l.id=b.id.libroId
                        AND b.id.usuarioId=:idUsuarioLogin LEFT JOIN Review r ON l.id=r.libro.id WHERE  ll.lista.id=:listaId AND (:busqueda IS NULL OR LOWER(l.titulo) LIKE LOWER(CONCAT('%', :busqueda, '%'))
                        OR LOWER(l.autor) LIKE LOWER(CONCAT('%', :busqueda, '%'))) GROUP BY l.id
                        """)
        Slice<DetalleLibroDTO> recuperarLibrosListaPaginados(@Param("idUsuarioLogin") Long idUsuarioLogin,
                        @Param("listaId") long listaId, @Param("busqueda") String busqueda, Pageable pageable);

}
