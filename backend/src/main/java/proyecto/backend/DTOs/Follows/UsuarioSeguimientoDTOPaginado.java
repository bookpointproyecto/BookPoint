package proyecto.backend.DTOs.Follows;

import java.util.List;

public class UsuarioSeguimientoDTOPaginado {
    private List<UsuarioSeguimientoDTO> contenido;
    private int numeroPagina;
    private boolean ultimaPagina;

    public UsuarioSeguimientoDTOPaginado() {
    }

    public UsuarioSeguimientoDTOPaginado(List<UsuarioSeguimientoDTO> contenido, int numeroPagina,
            boolean ultimaPagina) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultimaPagina = ultimaPagina;
    }

    public List<UsuarioSeguimientoDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<UsuarioSeguimientoDTO> contenido) {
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
