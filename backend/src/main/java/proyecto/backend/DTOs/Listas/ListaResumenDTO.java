package proyecto.backend.DTOs.Listas;

public class ListaResumenDTO {
    private Long id;
    private String nombre;
    private boolean contieneLibro;

    public ListaResumenDTO() {
    }

    public ListaResumenDTO(Long id, String nombre,boolean contieneLibro) {
        this.id = id;
        this.nombre = nombre;
        this.contieneLibro=contieneLibro;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }


    public boolean isContieneLibro() {
        return contieneLibro;
    }

    public void setContieneLibro(boolean contieneLibro) {
        this.contieneLibro = contieneLibro;
    }
}
