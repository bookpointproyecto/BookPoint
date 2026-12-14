package proyecto.backend.DTOs.Perfil;

public class UsuarioPopularDTO {

    private String nombreUsuario;
    private String nombre;
    private String imagenPerfil;
    private Long totalLibros;
    private Long totalReviews;
    private Long totalSeguidores;

    public UsuarioPopularDTO() {
    }

    public UsuarioPopularDTO(String nombreUsuario, String nombre, String imagenPerfil, Long totalLibros,
            Long totalReviews, Long totalSeguidores) {
        this.nombreUsuario = nombreUsuario;
        this.nombre = nombre;
        this.imagenPerfil = imagenPerfil;
        this.totalLibros = totalLibros;
        this.totalReviews = totalReviews;
        this.totalSeguidores = totalSeguidores;
    }

    public String getNombreUsuario() {
        return nombreUsuario;
    }

    public void setNombreUsuario(String nombreUsuario) {
        this.nombreUsuario = nombreUsuario;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Long getTotalLibros() {
        return totalLibros;
    }

    public void setTotalLibros(Long totalLibros) {
        this.totalLibros = totalLibros;
    }

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
    }

    public Long getTotalReviews() {
        return totalReviews;
    }

    public void setTotalReviews(Long totalReviews) {
        this.totalReviews = totalReviews;
    }

    public Long getTotalSeguidores() {
        return totalSeguidores;
    }

    public void setTotalSeguidores(Long totalSeguidores) {
        this.totalSeguidores = totalSeguidores;
    }

}
