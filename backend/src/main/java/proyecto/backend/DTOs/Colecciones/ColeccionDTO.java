package proyecto.backend.DTOs.Colecciones;

import java.time.LocalDate;

public class ColeccionDTO {

    private Long idLibro;
    private String idObra;
    private String idEdicion;
    private String titulo;
    private String autor;
    private String cover;
    private String descripcion;
    private String fechaPublicacion;
    private Integer numeroPaginas;

    private LocalDate fechaIncorporacion;
    private String estadoUsuario;

    private Long cantidad;
    private Double puntuacion;

    public ColeccionDTO() {
    }

    public ColeccionDTO(Long idLibro, String idObra, String idEdicion, String titulo, String autor, String cover,
            String descripcion, String fechaPublicacion, Integer numeroPaginas, Double puntuacion, Long cantidad) {
        this.idLibro = idLibro;
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;
        this.descripcion = descripcion;
        this.fechaPublicacion = fechaPublicacion;
        this.numeroPaginas = numeroPaginas;
        this.puntuacion = puntuacion;
        this.cantidad = cantidad;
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

    public LocalDate getFechaIncorporacion() {
        return fechaIncorporacion;
    }

    public void setFechaIncorporacion(LocalDate fechaIncorporacion) {
        this.fechaIncorporacion = fechaIncorporacion;
    }

    public String getEstadoUsuario() {
        return estadoUsuario;
    }

    public void setEstadoUsuario(String estadoUsuario) {
        this.estadoUsuario = estadoUsuario;
    }

    public Long getCantidad() {
        return cantidad;
    }

    public void setCantidad(Long cantidad) {
        this.cantidad = cantidad;
    }

    public Double getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Double puntuacion) {
        this.puntuacion = puntuacion;
    }

    public Long getIdLibro() {
        return idLibro;
    }

    public void setIdLibro(Long idLibro) {
        this.idLibro = idLibro;
    }
}
