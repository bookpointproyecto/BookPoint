package proyecto.backend.DTOs.Usuario;

public class UsuarioInfoDTO {

    String nombre;
    String descripcion;
    String imagenPerfil;

    public UsuarioInfoDTO() {
    }

    public UsuarioInfoDTO(String nombre, String descripcion, String imagenPerfil) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.imagenPerfil = imagenPerfil;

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

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
    }

}
