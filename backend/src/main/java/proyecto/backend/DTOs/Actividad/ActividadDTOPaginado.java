package proyecto.backend.DTOs.Actividad;

import java.util.List;

public class ActividadDTOPaginado {
    private List<ActividadDTO> contenido;
    private int numeroPagina;
    private boolean ultimaPagina;

    public ActividadDTOPaginado() {
    }

    public ActividadDTOPaginado(List<ActividadDTO> contenido, int numeroPagina, boolean ultimaPagina) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultimaPagina = ultimaPagina;
    }

    public List<ActividadDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<ActividadDTO> contenido) {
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
