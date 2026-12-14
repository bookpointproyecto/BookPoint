package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTO;
import proyecto.backend.DTOs.Biblioteca.DetalleLibroDTOPaginado;
import proyecto.backend.Servicios.BibliotecaService;

@RestController
@RequestMapping("/api/biblioteca")
public class BibliotecaController {

    BibliotecaService bibliotecaService;

    public BibliotecaController(BibliotecaService bibliotecaService) {

        this.bibliotecaService = bibliotecaService;
    }

    @PostMapping
    public ResponseEntity<Void> guardarLibroBiblioteca(@RequestBody DetalleLibroDTO info,
            @AuthenticationPrincipal UserDetails principal) {

        bibliotecaService.guardarEnBiblioteca(info, principal.getUsername());

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/libros")
    public ResponseEntity<DetalleLibroDTOPaginado> recuperarLibrosBiblioteca(
            @RequestParam("nombreUsuario") String nombreUsuario, @RequestParam("pageNumber") int pageNumber,
            @RequestParam("pageSize") int pageSize, @RequestParam("sortField") String sortfield,
            @RequestParam("sortDir") String sortDir, @RequestParam("busqueda") String busqueda,
            @RequestParam(value = "estado", required = false) String estado,
            @AuthenticationPrincipal UserDetails principal) {
        String usuarioLogin = principal != null ? principal.getUsername() : "";
        DetalleLibroDTOPaginado resultado = bibliotecaService.buscarLibrosBibliotecaUsuario(nombreUsuario, usuarioLogin,
                busqueda, estado, pageNumber, pageSize, sortfield, sortDir);
        return ResponseEntity.ok(resultado);
    }

    @DeleteMapping("/{idLibro}")
    public ResponseEntity<Void> eliminarLibroBiblioteca(@PathVariable String idLibro,
            @AuthenticationPrincipal UserDetails principal) {

        bibliotecaService.eliminarLibroBiblioteca(idLibro, principal.getUsername());

        return ResponseEntity.ok().build();
    }

}
