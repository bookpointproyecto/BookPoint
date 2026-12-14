package proyecto.backend.DTOs.Listas;

import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;

import java.time.LocalDateTime;
import java.util.List;

public class ListaCompletaDTO {
    private Long id;
    private String nombre;
    private String descripcion;
    private LocalDateTime fechaCreacion;

    private List<DetalleLibroDTO> libros;

    public ListaCompletaDTO() {
    }

    public ListaCompletaDTO(Long id, String nombre, String descripcion, LocalDateTime fechaCreacion,
            List<DetalleLibroDTO> libros) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.fechaCreacion = fechaCreacion;
        this.libros = libros;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDateTime fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public List<DetalleLibroDTO> getLibros() {
        return libros;
    }

    public void setLibros(List<DetalleLibroDTO> libros) {
        this.libros = libros;
    }
}
