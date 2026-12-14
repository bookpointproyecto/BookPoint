package proyecto.backend.Entidades;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "biblioteca_usuario")
public class BibliotecaUsuario {

    @EmbeddedId
    private BibliotecaUsuarioId id;

    private String estado;
    @Column(name = "fecha_incorporacion")
    private LocalDate fechaIncorporacion;
    @Column(name = "fecha_actualizacion")
    private LocalDate fechaActualizacion;

    public BibliotecaUsuario() {

    }

    public BibliotecaUsuario(BibliotecaUsuarioId id, String estado, LocalDate fechaIncorporacion,
            LocalDate fechaActualizacion) {
        this.id = id;
        this.estado = estado;
        this.fechaIncorporacion = fechaIncorporacion;
        this.fechaActualizacion = fechaActualizacion;
    }

    public BibliotecaUsuarioId getId() {
        return id;
    }

    public void setId(BibliotecaUsuarioId id) {
        this.id = id;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public LocalDate getFechaIncorporacion() {
        return fechaIncorporacion;
    }

    public void setFechaIncorporacion(LocalDate fechaIncorporacion) {
        this.fechaIncorporacion = fechaIncorporacion;
    }

    public LocalDate getFechaActualizacion() {
        return fechaActualizacion;
    }

    public void setFechaActualizacion(LocalDate fechaActualizacion) {
        this.fechaActualizacion = fechaActualizacion;
    }
}
