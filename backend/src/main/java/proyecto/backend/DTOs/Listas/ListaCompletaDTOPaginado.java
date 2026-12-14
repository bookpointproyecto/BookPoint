package proyecto.backend.DTOs.Listas;

import java.util.List;

public class ListaCompletaDTOPaginado {
    List<ListaCompletaDTO> contenido;
    private int numeroPagina;
    private boolean ultimaPagina;

    public ListaCompletaDTOPaginado() {
    }

    public ListaCompletaDTOPaginado(List<ListaCompletaDTO> contenido, int numeroPagina, boolean ultimaPagina) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultimaPagina = ultimaPagina;
    }

    public List<ListaCompletaDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<ListaCompletaDTO> contenido) {
        this.contenido = contenido;
    }

    public int getNumeroPagina() {
        return numeroPagina;
    }

    public void setNumeroPagina(int numeroPagina) {
        this.numeroPagina = numeroPagina;
    }

    public boolean isUltimaPagina() {
        return ultimaPagina;
    }

    public void setUltimaPagina(boolean ultimaPagina) {
        this.ultimaPagina = ultimaPagina;
    }
}
