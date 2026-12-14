package proyecto.backend.DTOs.Perfil;

import java.util.List;

public class UsuarioPopularDTOPaginado {
    private List<UsuarioPopularDTO> contenido;
    private int paginaActual;
    private boolean ultimaPagina;

    public UsuarioPopularDTOPaginado() {
    }

    public UsuarioPopularDTOPaginado(List<UsuarioPopularDTO> contenido, int paginaActual, boolean ultimaPagina) {
        this.contenido = contenido;
        this.paginaActual = paginaActual;
        this.ultimaPagina = ultimaPagina;
    }

    public List<UsuarioPopularDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<UsuarioPopularDTO> contenido) {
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
