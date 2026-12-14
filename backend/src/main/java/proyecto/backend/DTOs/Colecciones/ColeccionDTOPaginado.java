package proyecto.backend.DTOs.Colecciones;

import java.util.List;

public class ColeccionDTOPaginado {

    private List<ColeccionDTO> contenido;
    private int paginaActual;
    private boolean ultimaPagina;

    public ColeccionDTOPaginado(List<ColeccionDTO> contenido, int paginaActual, boolean ultimaPagina) {
        this.contenido = contenido;
        this.paginaActual = paginaActual;
        this.ultimaPagina = ultimaPagina;
    }

    public List<ColeccionDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<ColeccionDTO> contenido) {
        this.contenido = contenido;
    }

    public int getPaginaActual() {
        return paginaActual;
    }

    public void setPaginaActual(int paginaActual) {
        this.paginaActual = paginaActual;
    }

    public boolean isUltimaPagina() {
        return ultimaPagina;
    }

    public void setUltimaPagina(boolean ultimaPagina) {
        this.ultimaPagina = ultimaPagina;
    }
}