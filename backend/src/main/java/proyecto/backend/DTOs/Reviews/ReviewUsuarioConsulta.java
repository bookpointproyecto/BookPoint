package proyecto.backend.DTOs.Reviews;

import java.time.LocalDate;

public class ReviewUsuarioConsulta {

    private Long id;
    private Float puntuacion;
    private String texto;
    private LocalDate fechaCreacion;
    private Long numeroLikes;

    private String idObra;
    private String idEdicion;
    private String titulo;
    private String autor;
    private String cover;

    public ReviewUsuarioConsulta() {
    }

    public ReviewUsuarioConsulta(Long id, Float puntuacion, String texto, LocalDate fechaCreacion, Long numeroLikes,
            String idObra, String idEdicion, String titulo, String autor, String cover) {
        this.id = id;
        this.puntuacion = puntuacion;
        this.texto = texto;
        this.fechaCreacion = fechaCreacion;
        this.numeroLikes = numeroLikes;
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;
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

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getIdObra() {
        return idObra;
    }

    public void setIdObra(String idObra) {
        this.idObra = idObra;
    }

    public Long getNumeroLikes() {
        return numeroLikes;
    }

    public void setNumeroLikes(Long numeroLikes) {
        this.numeroLikes = numeroLikes;
    }

    public String getIdEdicion() {
        return idEdicion;
    }

    public void setIdEdicion(String idEdicion) {
        this.idEdicion = idEdicion;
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
}
