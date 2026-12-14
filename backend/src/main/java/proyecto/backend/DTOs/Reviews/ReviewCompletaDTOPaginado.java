package proyecto.backend.DTOs.Reviews;

import java.util.List;

public class ReviewCompletaDTOPaginado {
    private List<ReviewCompletaDTO> contenido;
    private ReviewCompletaDTO miReview;
    private int paginaActual;
    private boolean ultimaPagina;

    public ReviewCompletaDTOPaginado() {
    }

    public ReviewCompletaDTOPaginado(List<ReviewCompletaDTO> contenido, ReviewCompletaDTO miReview, int paginaActual,
            boolean ultimaPagina) {
        this.contenido = contenido;
        this.miReview = miReview;
        this.paginaActual = paginaActual;
        this.ultimaPagina = ultimaPagina;
    }

    public List<ReviewCompletaDTO> getContenido() {
        return contenido;
    }

    public void setContenido(List<ReviewCompletaDTO> contenido) {
        this.contenido = contenido;
    }

    public ReviewCompletaDTO getMiReview() {
        return miReview;
    }

    public void setMiReview(ReviewCompletaDTO miReview) {
        this.miReview = miReview;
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
