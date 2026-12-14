package proyecto.backend.DTOs.Biblioteca;

import proyecto.backend.Entidades.Libro;

import java.time.LocalDate;

public class DetalleLibroDTO {

    private String idObra;
    private String idEdicion;
    private String titulo;
    private String autor;
    private String cover;
    private String descripcion;
    private String fechaPublicacion;
    private Integer numeroPaginas;

    private LocalDate fechaIncorporacion;
    private String estado;

    private Double puntuacion;

    public DetalleLibroDTO() {
    }

    public DetalleLibroDTO(String idObra, String idEdicion, String titulo, String autor, String cover,
            String descripcion, String fechaPublicacion, Integer numeroPaginas, String estado,
            LocalDate fechaIncorporacion, Double puntuacion) {
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;
        this.descripcion = descripcion;
        this.fechaPublicacion = fechaPublicacion;
        this.numeroPaginas = numeroPaginas;
        this.estado = estado;
        this.fechaIncorporacion = fechaIncorporacion;
        this.puntuacion = puntuacion;
    }

    public DetalleLibroDTO(Libro libro) {
        this.idObra = libro.getIdObra();
        this.idEdicion = libro.getIdEdicion();
        this.titulo = libro.getTitulo();
        this.autor = libro.getAutor();
        this.cover = libro.getCover();
        this.descripcion = libro.getDescripcion();
        this.fechaPublicacion = libro.getFechaPublicacion();
        this.numeroPaginas = libro.getNumeroPaginas();
    }

    public DetalleLibroDTO(String idObra, String idEdicion, String titulo, String autor, String cover,
            String descripcion, String fechaPublicacion, Integer numeroPaginas, String estado,
            LocalDate fechaIncorporacion) {
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;
        this.descripcion = descripcion;
        this.fechaPublicacion = fechaPublicacion;
        this.numeroPaginas = numeroPaginas;
        this.estado = estado;
        this.fechaIncorporacion = fechaIncorporacion;
    }

    public String getIdObra() {
        return idObra;
    }

    public void setIdObra(String idObra) {
        this.idObra = idObra;
    }

    public String getIdEdicion() {
        return idEdicion;
    }

    public void setIdEdicion(String idEdicion) {
        this.idEdicion = idEdicion;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getAutor() {
        return autor;
    }

    public void setAutor(String autor) {
        this.autor = autor;
    }

    public String getCover() {
        return cover;
    }

    public void setCover(String cover) {
        this.cover = cover;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getFechaPublicacion() {
        return fechaPublicacion;
    }

    public void setFechaPublicacion(String fechaPublicacion) {
        this.fechaPublicacion = fechaPublicacion;
    }

    public Integer getNumeroPaginas() {
        return numeroPaginas;
    }

    public void setNumeroPaginas(Integer numeroPaginas) {
        this.numeroPaginas = numeroPaginas;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public LocalDate getFechaIncorporacion() {
        return fechaIncorporacion;
    }

    public void setFechaIncorporacion(LocalDate fechaIncorporacion) {
        this.fechaIncorporacion = fechaIncorporacion;
    }

    public Double getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Double puntuacion) {
        this.puntuacion = puntuacion;
    }
}
