package proyecto.backend.Entidades;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class SeguimientosId implements Serializable {
    @Column(name="id_seguidor")
    private  Long idSeguidor;
    @Column(name="id_seguido")
    private Long idSeguido;

    public SeguimientosId() {
    }

    public SeguimientosId(Long idSeguidor, Long idSeguido) {
        this.idSeguidor = idSeguidor;
        this.idSeguido = idSeguido;
    }

    public Long getIdSeguidor() {
        return idSeguidor;
    }

    public void setIdSeguidor(Long idSeguidor) {
        this.idSeguidor = idSeguidor;
    }

    public Long getIdSeguido() {
        return idSeguido;
    }

    public void setIdSeguido(Long idSeguido) {
        this.idSeguido = idSeguido;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SeguimientosId that)) return false;

        return Objects.equals(idSeguidor, that.idSeguidor)
                && Objects.equals(idSeguido, that.idSeguido);
    }

    @Override
    public int hashCode() {
        return Objects.hash(idSeguidor, idSeguido);
    }
}
