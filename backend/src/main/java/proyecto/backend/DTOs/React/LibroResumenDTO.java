package proyecto.backend.DTOs.React;

import jakarta.validation.constraints.NotBlank;

public class LibroResumenDTO {

    @NotBlank(message = "El identificador de obra es obligatorio")
    private String idObra;

    @NotBlank(message = "El identificador de edición es obligatorio")
    private String idEdicion;

    @NotBlank(message = "El título es obligatorio")
    private String titulo;

    @NotBlank(message = "El autor es obligatorio")
    private String autor;

    private String cover;

    public LibroResumenDTO() {
    }

    public LibroResumenDTO(String idObra, String idEdicion, String titulo, String autor, String cover) {
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;

    }

    public String getIdObra() {
        return idObra;
    }

    public void setIdObra(String idObra) {
        this.idObra = idObra;
    }

    public String getIdEdicion() {
        return idEdicion;
    }

    public void setIdEdicion(String idEdicion) {
        this.idEdicion = idEdicion;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getAutor() {
        return autor;
    }

    public void setAutor(String autor) {
        this.autor = autor;
    }

    public String getCover() {
        return cover;
    }

    public void setCover(String cover) {
        this.cover = cover;
    }

}
