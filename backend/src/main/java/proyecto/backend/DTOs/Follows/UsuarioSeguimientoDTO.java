package proyecto.backend.DTOs.Follows;

public class UsuarioSeguimientoDTO {
    private String nombreUsuario;
    private String nombre;
    private String imagenPerfil;
    private boolean userFollow;

    public UsuarioSeguimientoDTO() {
    }

    public UsuarioSeguimientoDTO(String nombreUsuario,String nombre, String imagenPerfil ,boolean userFollow) {
        this.nombreUsuario = nombreUsuario;
        this.imagenPerfil = imagenPerfil;
        this.nombre = nombre;
        this.userFollow = userFollow;
    }
    public UsuarioSeguimientoDTO(String nombreUsuario,String nombre, String imagenPerfil ) {
        this.nombreUsuario = nombreUsuario;
        this.imagenPerfil = imagenPerfil;
        this.nombre = nombre;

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

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
    }

    public boolean isUserFollow() {
        return userFollow;
    }

    public void setUserFollow(boolean userFollow) {
        this.userFollow = userFollow;
    }
}
