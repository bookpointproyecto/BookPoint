package proyecto.backend.Entidades;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;

@Embeddable
public class ListaLibroId implements Serializable {

    @Column(name="id_lista")
     private Long listaId;
    @Column(name="id_libro")
     private Long libroId;

    public ListaLibroId() {
    }

    public ListaLibroId(Long listaId, Long libroId) {
        this.listaId = listaId;
        this.libroId = libroId;
    }

    public Long getListaId() {
        return listaId;
    }

    public void setListaId(Long listaId) {
        this.listaId = listaId;
    }

    public Long getLibroId() {
        return libroId;
    }

    public void setLibroId(Long libroId) {
        this.libroId = libroId;
    }
}
