package proyecto.backend.DTOs.Reviews;

import java.util.List;

public class ReviewUsuarioDTOPaginado {
    List<ReviewUsuarioDTO> contenido;
    int numeroPagina;
    boolean ultimaPagina;

    public ReviewUsuarioDTOPaginado() {
    }

    public ReviewUsuarioDTOPaginado(List<ReviewUsuarioDTO> contenido, int numeroPagina, boolean ultimaPagina) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultimaPagina = ultimaPagina;
    }

    public List<ReviewUsuarioDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<ReviewUsuarioDTO> contenido) {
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
