package proyecto.backend.DTOs.Reviews;

import java.util.List;

public class ReviewPopularDTOPaginado {

    List<ReviewPopularDTO> contenido;
    int numeroPagina;
    boolean ultimaPagina;

    public ReviewPopularDTOPaginado() {
    }

    public ReviewPopularDTOPaginado(List<ReviewPopularDTO> contenido, int numeroPagina, boolean ultimaPagina) {
        this.contenido = contenido;
        this.numeroPagina = numeroPagina;
        this.ultimaPagina = ultimaPagina;
    }

    public List<ReviewPopularDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<ReviewPopularDTO> contenido) {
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
