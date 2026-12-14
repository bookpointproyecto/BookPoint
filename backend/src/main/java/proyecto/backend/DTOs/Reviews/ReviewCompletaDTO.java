package proyecto.backend.DTOs.Reviews;

import java.time.LocalDate;

public class ReviewCompletaDTO {

    private Long id;
    private String nombreUsuario;
    private String nombre;
    private String imagenPerfil;
    private String texto;
    private Float puntuacion;
    private LocalDate fechaCreacion;
    private LocalDate fechaActualizacion;
    private Long numeroLikes;
    private boolean usuarioLike;

    public ReviewCompletaDTO() {
    }

    public ReviewCompletaDTO(Long id, boolean usuarioLike, Long numeroLikes, LocalDate fechaActualizacion,
            LocalDate fechaCreacion, Float puntuacion, String texto, String imagenPerfil, String nombreUsuario,
            String nombre) {
        this.id = id;

        this.usuarioLike = usuarioLike;
        this.numeroLikes = numeroLikes;
        this.fechaActualizacion = fechaActualizacion;
        this.fechaCreacion = fechaCreacion;
        this.puntuacion = puntuacion;
        this.texto = texto;
        this.imagenPerfil = imagenPerfil;
        this.nombreUsuario = nombreUsuario;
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

    public String getTexto() {
        return texto;
    }

    public void setTexto(String texto) {
        this.texto = texto;
    }

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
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

    public boolean isUsuarioLike() {
        return usuarioLike;
    }

    public void setUsuarioLike(boolean usuarioLike) {
        this.usuarioLike = usuarioLike;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }
}
