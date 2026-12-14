package proyecto.backend.Entidades;

import jakarta.persistence.*;

@Entity
@Table(name = "perfiles_usuario")
public class PerfilUsuario {

    @Id
    @Column(name = "id_usuario")
    private Long idUsuario;

    @MapsId
    @OneToOne
    @JoinColumn(name = "id_usuario")
    private Usuario usuario;

    @Column(name = "imagen_perfil")
    private String imagenPerfil;

    @Column(name = "descripcion", length = 200)
    private String descripcion;

    public PerfilUsuario() {
    }

    public PerfilUsuario(Long idUsuario, Usuario usuario, String imagenPerfil, String descripcion) {
        this.idUsuario = idUsuario;
        this.usuario = usuario;
        this.imagenPerfil = imagenPerfil;

        this.descripcion = descripcion;
    }

    public Long getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public String getImagenPerfil() {
        return imagenPerfil;
    }

    public void setImagenPerfil(String imagenPerfil) {
        this.imagenPerfil = imagenPerfil;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
}
