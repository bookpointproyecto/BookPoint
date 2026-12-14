package proyecto.backend.DTOs.Reviews;

import java.time.LocalDate;

public class ReviewCompletaConsulta {
    private Long id;
    private String nombreUsuario;
    private String nombre;
    private String imagenPerfil;
    private String texto;
    private Float puntuacion;
    private LocalDate fechaCreacion;
    private LocalDate fechaActualizacion;
    private Long numeroLikes;

    public ReviewCompletaConsulta() {
    }

    public ReviewCompletaConsulta(Long id, String nombreUsuario, String nombre, String imagenPerfil, String texto,
            Float puntuacion, LocalDate fechaCreacion, LocalDate fechaActualizacion, Long numeroLikes) {
        this.id = id;
        this.nombreUsuario = nombreUsuario;
        this.texto = texto;
        this.imagenPerfil = imagenPerfil;
        this.puntuacion = puntuacion;
        this.fechaCreacion = fechaCreacion;
        this.fechaActualizacion = fechaActualizacion;
        this.numeroLikes = numeroLikes;
        this.nombre = nombre;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombreUsuario() {
        return nombreUsuario;
    }

    public void setNombreUsuario(String nombreUsuario) {
        this.nombreUsuario = nombreUsuario;
    }

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
    }

    public String getTexto() {
        return texto;
    }

    public void setTexto(String texto) {
        this.texto = texto;
    }

    public Float getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Float puntuacion) {
        this.puntuacion = puntuacion;
    }

    public LocalDate getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDate fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public LocalDate getFechaActualizacion() {
        return fechaActualizacion;
    }

    public void setFechaActualizacion(LocalDate fechaActualizacion) {
        this.fechaActualizacion = fechaActualizacion;
    }

    public Long getNumeroLikes() {
        return numeroLikes;
    }

    public void setNumeroLikes(Long numeroLikes) {
        this.numeroLikes = numeroLikes;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }
}
