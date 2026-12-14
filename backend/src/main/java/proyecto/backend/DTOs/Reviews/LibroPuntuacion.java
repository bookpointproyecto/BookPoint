package proyecto.backend.DTOs.Reviews;

public class LibroPuntuacion {
    Long idLibro;
    Double promedioPuntacion;

    public LibroPuntuacion() {
    }

    public LibroPuntuacion(Long idLibro, Double promedioPuntacion) {
        this.idLibro = idLibro;
        this.promedioPuntacion = promedioPuntacion;
    }

    public Long getIdLibro() {
        return idLibro;
    }

    public void setIdLibro(Long idLibro) {
        this.idLibro = idLibro;
    }

    public Double getPromedioPuntacion() {
        return promedioPuntacion;
    }

    public void setPromedioPuntacion(Double promedioPuntacion) {
        this.promedioPuntacion = promedioPuntacion;
    }
}
