package proyecto.backend.Controladores;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import proyecto.backend.DTOs.Listas.*;
import proyecto.backend.DTOs.React.LibroResumenDTO;

import proyecto.backend.Servicios.ListaService;

import java.util.List;

@RestController
@RequestMapping("/api/listas")
public class ListaController {

    ListaService listaService;

    public ListaController(ListaService listaService) {
        this.listaService = listaService;
    }

    @GetMapping
    public ResponseEntity<ListaCompletaDTOPaginado> obtenerListas(@RequestParam("nombreUsuario") String nombreUsuario,
            @RequestParam("pageNumber") int pageNumber, @RequestParam("pageSize") int pageSize,
            @RequestParam("busqueda") String busqueda) {
        ListaCompletaDTOPaginado resultado = listaService.recuperarListas(nombreUsuario, pageNumber, pageSize,
                busqueda);
        return ResponseEntity.ok(resultado);
    }

    @PostMapping
    public ResponseEntity<ListaResumenDTO> crearLista(@Valid @RequestBody ListaDTO datos,
            @AuthenticationPrincipal UserDetails principal) {
        ListaResumenDTO resultado = listaService.crearLista(datos, principal.getUsername());

        return ResponseEntity.status(HttpStatus.CREATED).body(resultado);
    }

    @GetMapping("/resumen")
    public ResponseEntity<List<ListaResumenDTO>> obtenerResumenListas(@RequestParam("idObra") String idObra,
            @AuthenticationPrincipal UserDetails principal) {
        List<ListaResumenDTO> resultado = listaService.recuperarResumenListas(idObra, principal.getUsername());

        return ResponseEntity.ok(resultado);
    }

    @PostMapping("/libros")
    public ResponseEntity<?> guardarLibroLista(@RequestBody ListaLibroDTO datos,
            @AuthenticationPrincipal UserDetails principal) {
        listaService.guardarLibroLista(datos, principal.getUsername());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ListaLibrosDTOPaginado> recuperarLista(@PathVariable Long id,
            @RequestParam("nombreUsuario") String nombreUsuario, @RequestParam("pageNumber") int pageNumber,
            @RequestParam("pageSize") int pageSize, @RequestParam("sortField") String sortfield,
            @RequestParam("sortDir") String sortDir, @RequestParam("busqueda") String busqueda,
            @AuthenticationPrincipal UserDetails principal) {

        String usuarioLogin = principal != null ? principal.getUsername() : "";
        return ResponseEntity.ok(listaService.recuperarLista(id, nombreUsuario, pageNumber, pageSize, sortfield,
                sortDir, busqueda, usuarioLogin));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> borrarLista(@PathVariable Long id, @AuthenticationPrincipal UserDetails principal) {
        listaService.borrarLista(id, principal.getUsername());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{idLista}/libros/{idLibro}")
    public ResponseEntity<?> eliminarLibroDeLista(@PathVariable Long idLista, @PathVariable String idLibro,
            @AuthenticationPrincipal UserDetails principal) {
        listaService.eliminarLibroLista(idLista, idLibro, principal.getUsername());
        return ResponseEntity.noContent().build();

    }

    @PutMapping("/{id}")
    public ResponseEntity<?> modificarLista(@PathVariable Long id, @RequestBody ListaDTO datos,
            @AuthenticationPrincipal UserDetails principal) {
        listaService.modificarLista(id, datos, principal.getUsername());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/libro/{id}")
    public ResponseEntity<?> guardarLibroListaModal(@PathVariable("id") Long idLista,
            @Valid @RequestBody LibroResumenDTO datos, @AuthenticationPrincipal UserDetails principal) {

        listaService.guardarLibroListaModal(datos, idLista, principal.getUsername());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/informacion")
    public ResponseEntity<?> recuperarInformacionLista(@PathVariable("id") Long idLista,
            @AuthenticationPrincipal UserDetails principal) {

        ListaDTO resultado = listaService.recuperarInformacionLista(idLista, principal.getUsername());

        return ResponseEntity.ok(resultado);

    }

}
