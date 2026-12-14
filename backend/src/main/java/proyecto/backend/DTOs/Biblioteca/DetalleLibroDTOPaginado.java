package proyecto.backend.DTOs.Biblioteca;

import java.util.List;

public class DetalleLibroDTOPaginado {
    private List<DetalleLibroDTO> contenido;
    private int numeroPagina;
    private boolean ultima;

    public DetalleLibroDTOPaginado() {
    }

    public DetalleLibroDTOPaginado(List<DetalleLibroDTO> contenido, int numeroPagina, boolean ultima) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultima = ultima;
    }

    public List<DetalleLibroDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<DetalleLibroDTO> contenido) {
        this.contenido = contenido;
    }

    public int getNumeroPagina() {
        return numeroPagina;
    }

    public void setNumeroPagina(int numeroPagina) {
        this.numeroPagina = numeroPagina;
    }

    public boolean isUltima() {
        return ultima;
    }

    public void setUltima(boolean ultima) {
        this.ultima = ultima;
    }
}
