package proyecto.backend.DTOs.Inicio;

public class LibroColeccionDTO {
    private String idObra;
    private String idEdicion;
    private String titulo;
    private String autor;
    private String cover;

    private Long cantidad;
    private Double puntuacion;

    public LibroColeccionDTO(String idObra, String idEdicion, String titulo, String autor, String cover,
            Long cantidad) {
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;
        this.cantidad = cantidad;
    }

    public LibroColeccionDTO(String idObra, String idEdicion, String titulo, String autor, String cover,
            Double puntuacion) {
        this.idObra = idObra;
        this.idEdicion = idEdicion;
        this.titulo = titulo;
        this.autor = autor;
        this.cover = cover;
        this.puntuacion = puntuacion;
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

    public Long getCantidad() {
        return cantidad;
    }

    public void setCantidad(Long cantidad) {
        this.cantidad = cantidad;
    }

    public Double getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Double puntuacion) {
        this.puntuacion = puntuacion;
    }
}
