package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import proyecto.backend.DTOs.Colecciones.ColeccionDTOPaginado;
import proyecto.backend.DTOs.Inicio.ColeccionesInicioDTO;
import proyecto.backend.Servicios.BibliotecaService;
import proyecto.backend.Servicios.ColeccionesService;

@RestController
@RequestMapping("/api/colecciones")
public class ColeccionesController {

    ColeccionesService coleccionesService;
    BibliotecaService bibliotecaService;

    public ColeccionesController(ColeccionesService coleccionesService, BibliotecaService bibliotecaService) {
        this.coleccionesService = coleccionesService;
        this.bibliotecaService = bibliotecaService;
    }

    @GetMapping
    public ResponseEntity<ColeccionesInicioDTO> recuperarColeccionesInicio() {

        ColeccionesInicioDTO colecciones = coleccionesService.recuperarColecciones();
        return ResponseEntity.ok(colecciones);
    }

    @GetMapping("/{tipo}")
    public ResponseEntity<ColeccionDTOPaginado> recuperarLibrosColeccion(@PathVariable("tipo") String tipo,
            @RequestParam("pageNumber") int pageNumber, @RequestParam("pageSize") int pageSize,
            @RequestParam("periodo") String periodo, @AuthenticationPrincipal UserDetails principal) {
        String nombreUsuario = principal != null ? principal.getUsername() : null;
        ColeccionDTOPaginado resultado = bibliotecaService.recuperarColeccion(tipo, pageNumber, pageSize, periodo,
                nombreUsuario);
        return ResponseEntity.ok(resultado);
    }
}
