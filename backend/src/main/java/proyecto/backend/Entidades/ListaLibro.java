package proyecto.backend.Entidades;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name="lista_libros")
public class ListaLibro {

    @EmbeddedId
    private ListaLibroId id;

    @MapsId("listaId")
    @ManyToOne
    @JoinColumn(name="id_lista")
    private Lista lista;

    @MapsId("libroId")
    @ManyToOne
    @JoinColumn(name="id_libro")
    private Libro libro;

    @Column(name="fecha_incorporacion")
    private LocalDate fechaIncorporacion;

    public ListaLibro() {
    }

    public ListaLibro(ListaLibroId id, Lista lista, Libro libro,LocalDate fechaIncorporacion) {
        this.id = id;
        this.lista = lista;
        this.libro = libro;
        this.fechaIncorporacion=fechaIncorporacion;
    }

    public Libro getLibro() {
        return libro;
    }

    public void setLibro(Libro libro) {
        this.libro = libro;
    }

    public ListaLibroId getId() {
        return id;
    }

    public void setId(ListaLibroId id) {
        this.id = id;
    }

    public Lista getLista() {
        return lista;
    }

    public void setLista(Lista lista) {
        this.lista = lista;
    }

    public LocalDate getFechaIncorporacion() {
        return fechaIncorporacion;
    }

    public void setFechaIncorporacion(LocalDate fechaIncorporacion) {
        this.fechaIncorporacion = fechaIncorporacion;
    }
}
