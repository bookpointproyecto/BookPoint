package proyecto.backend.DTOs.Inicio;

import proyecto.backend.DTOs.Inicio.LibroColeccionDTO;

import java.util.List;

public class ColeccionesInicioDTO {
    List<LibroColeccionDTO> masPopulares;
    List<LibroColeccionDTO> mejorValorados;
    List<LibroColeccionDTO> masLeidos;

    public ColeccionesInicioDTO() {
    }

    public ColeccionesInicioDTO(List<LibroColeccionDTO> masPopulares, List<LibroColeccionDTO> mejorValorados,
            List<LibroColeccionDTO> masLeidos) {
        this.masPopulares = masPopulares;
        this.mejorValorados = mejorValorados;
        this.masLeidos = masLeidos;
    }

    public List<LibroColeccionDTO> getMasPopulares() {
        return masPopulares;
    }

    public void setMasPopulares(List<LibroColeccionDTO> masPopulares) {
        this.masPopulares = masPopulares;
    }

    public List<LibroColeccionDTO> getMejorValorados() {
        return mejorValorados;
    }

    public void setMejorValorados(List<LibroColeccionDTO> mejorValorados) {
        this.mejorValorados = mejorValorados;
    }

    public List<LibroColeccionDTO> getMasLeidos() {
        return masLeidos;
    }

    public void setMasLeidos(List<LibroColeccionDTO> masLeidos) {
        this.masLeidos = masLeidos;
    }
}
