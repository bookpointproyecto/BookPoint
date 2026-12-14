package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import proyecto.backend.Clientes.OpenLibraryClient;
import proyecto.backend.DTOs.*;

import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.DTOs.React.LibroResumenDTO;

import proyecto.backend.Clientes.OpenLibraryClient;
import proyecto.backend.Servicios.LibroService;

import java.util.List;

@RestController
@RequestMapping("/api/libros")
public class LibroController {

    private final OpenLibraryClient openLibraryClient;
    private final LibroService libroService;

    public LibroController(LibroService libroService, OpenLibraryClient openLibraryClient) {
        this.openLibraryClient = openLibraryClient;
        this.libroService = libroService;
    }

    @GetMapping("/sugerencias")
    public ResponseEntity<List<LibroResumenDTO>> devolverSugerencias(@RequestParam("titulo") String titulo) {
        List<LibroResumenDTO> libros = openLibraryClient.buscarSugerencias(titulo);
        return ResponseEntity.ok(libros);
    }

    @GetMapping("/explorar")
    public ResponseEntity<LibroResumenDTOPaginado> resultadosExplorar(
            @RequestParam(name = "genero", required = false) String genero,
            @RequestParam(name = "orden", defaultValue = "rating") String ordenacion,
            @RequestParam(name = "pagina", defaultValue = "1") int pagina,
            @RequestParam(name = "limite", defaultValue = "25") int limite,
            @RequestParam(name = "busqueda", defaultValue = "") String busqueda) {

        LibroResumenDTOPaginado resultado = openLibraryClient.resultadosExplorar(genero, ordenacion, pagina, limite,
                busqueda);

        return ResponseEntity.ok(resultado);
    }

    @PostMapping("/detalles/{id}")
    public ResponseEntity<DetalleLibroDTO> detalleOpenLibrary(@PathVariable("id") String idEdicion,
            @RequestBody(required = false) LibroResumenDTO datos, @AuthenticationPrincipal UserDetails principal) {

        String nombreUsuario = principal != null ? principal.getUsername() : null;

        return ResponseEntity.ok(libroService.recuperarDetalles(datos, idEdicion, nombreUsuario));
    }

    @GetMapping("/busqueda/{id}")
    public ResponseEntity<List<LibroResumenDTO>> recuperarSugerenciasLista(@PathVariable("id") Long idLista,
            @RequestParam("busqueda") String busqueda, @RequestParam("pagina") int pagina,
            @RequestParam("limite") int limite, @AuthenticationPrincipal UserDetails principal) {
        String nombreUsuario = principal != null ? principal.getUsername() : null;

        List<LibroResumenDTO> resultado = openLibraryClient.recuperarSugerenciasLista(idLista, busqueda, pagina, limite,
                nombreUsuario);
        return ResponseEntity.ok(resultado);
    }

}
