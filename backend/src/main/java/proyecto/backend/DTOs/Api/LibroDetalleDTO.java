package proyecto.backend.DTOs.Api;

import java.time.LocalDate;

public class LibroDetalleDTO {

    private String fechaPublicacion;
    private Integer numeroPaginas;
    private String descripcion;
    private String estado;
    private LocalDate fechaIncorporacion;
    private Double puntuacion;

    public LibroDetalleDTO() {
    }

    public LibroDetalleDTO(String fechaPublicacion, Integer numeroPaginas, String descripcion, String estado,
            LocalDate fechaIncorporacion, Double puntuacion) {
        this.fechaPublicacion = fechaPublicacion;
        this.numeroPaginas = numeroPaginas;
        this.descripcion = descripcion;
        this.estado = estado;
        this.fechaIncorporacion = fechaIncorporacion;
        this.puntuacion = puntuacion;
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

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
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
