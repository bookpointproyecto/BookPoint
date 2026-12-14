package proyecto.backend.DTOs.Perfil;

import java.time.LocalDate;

public class PerfilCompletoDTO {
    private String nombreUsuario;
    private String nombre;
    private String descripcion;
    private String imagenPerfil;

    private LocalDate fechaRegistro;
    private Long quieroLeer;
    private Long leyendo;
    private Long terminados;
    private Long numeroSeguidores;
    private Long numeroSiguiendo;
    private boolean userFollow;

    public PerfilCompletoDTO() {
    }

    public PerfilCompletoDTO(String nombreUsuario, String nombre, String descripcion, LocalDate fechaRegistro,
            String imagenPerfil, Long quieroLeer, Long leyendo, Long terminados, Long numeroSeguidores,
            Long numeroSiguiendo, boolean userFollow) {
        this.nombreUsuario = nombreUsuario;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.fechaRegistro = fechaRegistro;
        this.imagenPerfil = imagenPerfil;

        this.quieroLeer = quieroLeer;
        this.leyendo = leyendo;
        this.terminados = terminados;
        this.numeroSiguiendo = numeroSiguiendo;
        this.numeroSeguidores = numeroSeguidores;
        this.userFollow = userFollow;
    }

    public LocalDate getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(LocalDate fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
    }

    public Long getLeyendo() {
        return leyendo;
    }

    public void setLeyendo(Long leyendo) {
        this.leyendo = leyendo;
    }

    public Long getTerminados() {
        return terminados;
    }

    public void setTerminados(Long terminados) {
        this.terminados = terminados;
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

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public void setQuieroLeer(Long quieroLeer) {
        this.quieroLeer = quieroLeer;
    }

    public Long getQuieroLeer() {
        return quieroLeer;
    }

    public Long getNumeroSeguidores() {
        return numeroSeguidores;
    }

    public void setNumeroSeguidores(Long numeroSeguidores) {
        this.numeroSeguidores = numeroSeguidores;
    }

    public Long getNumeroSiguiendo() {
        return numeroSiguiendo;
    }

    public void setNumeroSiguiendo(Long numeroSiguiendo) {
        this.numeroSiguiendo = numeroSiguiendo;
    }

    public boolean isUserFollow() {
        return userFollow;
    }

    public void setUserFollow(boolean userFollow) {
        this.userFollow = userFollow;
    }
}
