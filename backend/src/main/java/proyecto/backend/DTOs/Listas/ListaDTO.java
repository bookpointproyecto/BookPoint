package proyecto.backend.DTOs.Listas;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class ListaDTO {

    @NotBlank(message = "El nombre de la lista es obligatorio")
    @Size(min = 3, max = 80,
            message = "El nombre debe tener entre 3 y 50 caracteres")
    private String nombre;

    @Size(max = 200,
            message = "La descripción no puede superar los 300 caracteres")
    private String descripcion;


    public ListaDTO() {
    }

    public ListaDTO(String nombre, String descripcion) {
        this.nombre = nombre;
        this.descripcion = descripcion;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
}
