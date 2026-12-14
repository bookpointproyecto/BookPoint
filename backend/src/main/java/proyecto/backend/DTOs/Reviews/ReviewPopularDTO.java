package proyecto.backend.DTOs.Reviews;

public class ReviewPopularDTO {

    private Long idReview;
    private String idObra;
    private String idEdicion;
    private String tituloLibro;
    private String fechaPublicacion;
    private String coverLibro;
    private String nombreUsuario;
    private String imagenPerfil;
    private Float puntuacion;
    private String texto;
    private Long totalLikes;

    public ReviewPopularDTO() {
    }

    public ReviewPopularDTO(Long idReview, String idObra, String idEdicion, String tituloLibro,String fechaPublicacion, String coverLibro,
                            String nombreUsuario, String imagenPerfil, Float puntuacion, String texto,
                            Long totalLikes) {
        this.idReview = idReview;
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.tituloLibro = tituloLibro;
        this.fechaPublicacion=fechaPublicacion;
        this.coverLibro = coverLibro;

        this.nombreUsuario = nombreUsuario;
        this.imagenPerfil =imagenPerfil;
        this.puntuacion = puntuacion;
        this.texto = texto;
        this.totalLikes = totalLikes;
    }

    public Long getIdReview() {
        return idReview;
    }

    public void setIdReview(Long idReview) {
        this.idReview = idReview;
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

    public String getTituloLibro() {
        return tituloLibro;
    }

    public void setTituloLibro(String tituloLibro) {
        this.tituloLibro = tituloLibro;
    }

    public String getFechaPublicacion() {
        return fechaPublicacion;
    }

    public void setFechaPublicacion(String fechaPublicacion) {
        this.fechaPublicacion = fechaPublicacion;
    }

    public String getCoverLibro() {
        return coverLibro;
    }

    public void setCoverLibro(String coverLibro) {
        this.coverLibro = coverLibro;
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

    public Long getTotalLikes() {
        return totalLikes;
    }

    public void setTotalLikes(Long totalLikes) {
        this.totalLikes = totalLikes;
    }
}
