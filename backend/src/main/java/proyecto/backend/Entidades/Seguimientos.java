package proyecto.backend.Entidades;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table (name="seguimientos")
public class Seguimientos {

    @EmbeddedId
    private SeguimientosId id;

    LocalDateTime fecha_seguimiento;

    public Seguimientos() {
    }

    public Seguimientos(SeguimientosId id, LocalDateTime fecha_seguimiento) {
        this.id = id;
        this.fecha_seguimiento = fecha_seguimiento;
    }

    public SeguimientosId getId() {
        return id;
    }

    public void setId(SeguimientosId id) {
        this.id = id;
    }

    public LocalDateTime getFecha_seguimiento() {
        return fecha_seguimiento;
    }

    public void setFecha_seguimiento(LocalDateTime fecha_seguimiento) {
        this.fecha_seguimiento = fecha_seguimiento;
    }
}
