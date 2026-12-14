package proyecto.backend.Entidades;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;

@Embeddable
public class BibliotecaUsuarioId implements Serializable {

    @Column(name = "usuario_id")
    private Long usuarioId;

    @Column(name = "libro_id")
    private Long libroId;

    public BibliotecaUsuarioId() {
    }

    public BibliotecaUsuarioId(Long usuarioId, Long libroId) {
        this.usuarioId = usuarioId;
        this.libroId = libroId;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Long getLibroId() {
        return libroId;
    }

    public void setLibroId(Long libroId) {
        this.libroId = libroId;
    }
}
