package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import proyecto.backend.DTOs.Follows.UsuarioSeguimientoDTOPaginado;
import proyecto.backend.Servicios.SeguimientosService;

@RestController
@RequestMapping("/api/follows")
public class SeguimientosController {

    SeguimientosService seguimientosService;

    public SeguimientosController(SeguimientosService seguimientosService) {
        this.seguimientosService = seguimientosService;
    }

    @DeleteMapping("/{nombreUsuario}")
    public ResponseEntity<?> borrarFollow(@PathVariable("nombreUsuario") String nombreUsuario,
            @AuthenticationPrincipal UserDetails principal) {
        String usuarioLogin = principal != null ? principal.getUsername() : "";
        seguimientosService.borrarFollow(nombreUsuario, usuarioLogin);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{nombreUsuario}")
    public ResponseEntity<?> crearFollow(@PathVariable("nombreUsuario") String nombreUsuario,
            @AuthenticationPrincipal UserDetails principal) {
        String usuarioLogin = principal != null ? principal.getUsername() : "";
        seguimientosService.crearFollow(nombreUsuario, usuarioLogin);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{nombreUsuario}")
    public ResponseEntity<UsuarioSeguimientoDTOPaginado> recuperarUsuariosSeguimiento(
            @PathVariable String nombreUsuario, @RequestParam String tipo, @RequestParam int pageNumber,
            @RequestParam int pageSize, @AuthenticationPrincipal UserDetails principal) {
        String usuarioLogin = principal != null ? principal.getUsername() : "";

        UsuarioSeguimientoDTOPaginado resultado = seguimientosService.recuperarUsuariosSeguimiento(nombreUsuario, tipo,
                pageNumber, pageSize, usuarioLogin);

        return ResponseEntity.ok(resultado);
    }
}
