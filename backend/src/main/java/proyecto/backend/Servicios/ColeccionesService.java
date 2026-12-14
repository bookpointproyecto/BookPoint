package proyecto.backend.Servicios;

import org.springframework.stereotype.Service;
import proyecto.backend.DTOs.Inicio.ColeccionesInicioDTO;
import proyecto.backend.DTOs.Inicio.LibroColeccionDTO;

import java.util.List;

@Service
public class ColeccionesService {

    LibroService libroService;

    public ColeccionesService(LibroService libroService) {

        this.libroService = libroService;
    }

    public ColeccionesInicioDTO recuperarColecciones() {

        List<LibroColeccionDTO> masPopulares = libroService.recuperarLibrosInicio("masPopulares");
        List<LibroColeccionDTO> mejorValorados = libroService.recuperarLibrosInicio("mejorValorados");
        List<LibroColeccionDTO> masLeidos = libroService.recuperarLibrosInicio("masLeidos");
        return new ColeccionesInicioDTO(masPopulares, mejorValorados, masLeidos);

    }
}
