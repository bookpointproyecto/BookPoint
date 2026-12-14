package proyecto.backend.DTOs;

import proyecto.backend.DTOs.React.LibroResumenDTO;

import java.util.List;

public class LibroResumenDTOPaginado {

    private final List<LibroResumenDTO> libros;
    private final int totalResultados;

    public LibroResumenDTOPaginado(List<LibroResumenDTO> libros, int totalResultados) {
        this.libros = libros;
        this.totalResultados = totalResultados;
    }

    public List<LibroResumenDTO> getLibros() {
        return libros;
    }

    public int getTotalResultados() {
        return totalResultados;
    }
}