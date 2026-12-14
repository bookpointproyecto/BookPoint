package proyecto.backend.DTOs.Actividad;

import java.time.LocalDateTime;

public class ActividadDTO {

    private Long id;
    private String nombre;
    private String nombreUsuario;
    private String imagenPerfil;
    private String idEdicion;
    private String cover;
    private String titulo;
    private String autor;
    private String tipoActividad;
    private String estado;
    private Float puntuacion;
    private String textoReview;
    private LocalDateTime fechaActividad;

    public ActividadDTO() {
    }

    public ActividadDTO(Long id, String nombre, String nombreUsuario,String imagenPerfil,String idEdicion, String cover, String titulo, String autor,
                        String tipoActividad, String estado, Float puntuacion, String textoReview, LocalDateTime fechaActividad) {
        this.id = id;
        this.nombre = nombre;
        this.nombreUsuario = nombreUsuario;
        this.imagenPerfil=imagenPerfil;
        this.idEdicion=idEdicion;
        this.cover = cover;
        this.titulo = titulo;
        this.autor = autor;
        this.tipoActividad = tipoActividad;
        this.estado = estado;
        this.puntuacion = puntuacion;
        this.textoReview = textoReview;
        this.fechaActividad = fechaActividad;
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

    public String getIdEdicion() {
        return idEdicion;
    }

    public void setIdEdicion(String idEdicion) {
        this.idEdicion = idEdicion;
    }

    public String getCover() {
        return cover;
    }

    public void setCover(String cover) {
        this.cover = cover;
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

    public String getTipoActividad() {
        return tipoActividad;
    }

    public void setTipoActividad(String tipoActividad) {
        this.tipoActividad = tipoActividad;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Float getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Float puntuacion) {
        this.puntuacion = puntuacion;
    }

    public String getTextoReview() {
        return textoReview;
    }

    public void setTextoReview(String textoReview) {
        this.textoReview = textoReview;
    }

    public LocalDateTime getFechaActividad() {
        return fechaActividad;
    }

    public void setFechaActividad(LocalDateTime fechaActividad) {
        this.fechaActividad = fechaActividad;
    }
}
