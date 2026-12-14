package proyecto.backend.DTOs.Reviews;

import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;

public class ReviewDTO {
    DetalleLibroDTO libro;
    String texto;
    Float puntuacion;

    public ReviewDTO() {
    }

    public ReviewDTO(DetalleLibroDTO libro, String texto, Float puntuacion) {
        this.libro = libro;
        this.texto = texto;
        this.puntuacion = puntuacion;
    }

    public DetalleLibroDTO getLibro() {
        return libro;
    }

    public void setLibro(DetalleLibroDTO libro) {
        this.libro = libro;
    }

    public String getTexto() {
        return texto;
    }

    public void setTexto(String texto) {
        this.texto = texto;
    }

    public Float getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Float puntuacion) {
        this.puntuacion = puntuacion;
    }
}
