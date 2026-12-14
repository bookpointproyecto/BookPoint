package proyecto.backend.DTOs.Reviews;

import proyecto.backend.DTOs.React.LibroResumenDTO;

import java.time.LocalDate;

public class ReviewUsuarioDTO {

    private Long id;
    private Float puntuacion;
    private String texto;
    private LocalDate fechaCreacion;
    private Long numeroLikes;
    private LibroResumenDTO libro;

    public ReviewUsuarioDTO() {
    }

    public ReviewUsuarioDTO(Long id, Float puntuacion, String texto, LocalDate fechaCreacion, LibroResumenDTO libro,
            Long numeroLikes) {

        this.id = id;
        this.puntuacion = puntuacion;
        this.texto = texto;
        this.fechaCreacion = fechaCreacion;
        this.libro = libro;
        this.numeroLikes = numeroLikes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Float getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Float puntuacion) {
        this.puntuacion = puntuacion;
    }

    public String getTexto() {
        return texto;
    }

    public void setTexto(String texto) {
        this.texto = texto;
    }

    public LocalDate getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDate fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public LibroResumenDTO getLibro() {
        return libro;
    }

    public void setLibro(LibroResumenDTO libro) {
        this.libro = libro;
    }

    public Long getNumeroLikes() {
        return numeroLikes;
    }

    public void setNumeroLikes(Long numeroLikes) {
        this.numeroLikes = numeroLikes;
    }

}
