package proyecto.backend.DTOs.Listas;

public class ListaLibrosDTOPaginado {
    private ListaCompletaDTO contenido;
    private int numeroPagina;
    private boolean ultimaPagina;

    public ListaLibrosDTOPaginado() {
    }

    public ListaLibrosDTOPaginado(ListaCompletaDTO contenido, int numeroPagina, boolean ultimaPagina) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultimaPagina = ultimaPagina;
    }

    public ListaCompletaDTO getContenido() {
        return contenido;
    }

    public void setContenido(ListaCompletaDTO contenido) {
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
