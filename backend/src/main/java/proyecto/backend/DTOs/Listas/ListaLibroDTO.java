package proyecto.backend.DTOs.Listas;

import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;

public class ListaLibroDTO {
    Long idLista;
    DetalleLibroDTO detalleLibro;

    public ListaLibroDTO() {
    }

    public ListaLibroDTO(Long idLista, DetalleLibroDTO detalleLibro) {
        this.idLista = idLista;
        this.detalleLibro = detalleLibro;
    }

    public Long getIdLista() {
        return idLista;
    }

    public void setIdLista(Long idLista) {
        this.idLista = idLista;
    }

    public DetalleLibroDTO getDetalleLibro() {
        return detalleLibro;
    }

    public void setDetalleLibro(DetalleLibroDTO detalleLibro) {
        this.detalleLibro = detalleLibro;
    }
}
