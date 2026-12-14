package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import proyecto.backend.DTOs.Reviews.*;
import proyecto.backend.Servicios.ReviewService;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping("/libro/{idObra}")
    public ResponseEntity<ReviewCompletaDTOPaginado> recuperarReviewsLibro(@PathVariable("idObra") String idObra,
            @RequestParam("pageNumber") int pageNumber, @RequestParam("pageSize") int pageSize,
            @RequestParam("sortField") String sortField, @AuthenticationPrincipal UserDetails principal) {

        String nombreUsuario = principal != null ? principal.getUsername() : null;
        ReviewCompletaDTOPaginado resultado = reviewService.recuperarReviewsLibro(idObra, pageNumber, pageSize,
                sortField, nombreUsuario);
        return ResponseEntity.ok(resultado);
    }

    @PostMapping("/guardar")
    public ResponseEntity<ReviewCompletaDTO> guardarReview(@RequestBody ReviewDTO datos,
            @AuthenticationPrincipal UserDetails principal) {

        String nombreUsuario = principal != null ? principal.getUsername() : null;

        ReviewCompletaDTO resultado = reviewService.guardarReview(datos, nombreUsuario);
        return ResponseEntity.ok(resultado);
    }

    @DeleteMapping("/eliminar")
    public ResponseEntity<?> eliminarReview(@RequestParam("idReview") Long idReview,
            @AuthenticationPrincipal UserDetails principal) {
        reviewService.eliminarReview(idReview, principal.getUsername());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/usuario")
    public ResponseEntity<ReviewUsuarioDTOPaginado> recuperarReviewsUsuario(
            @AuthenticationPrincipal UserDetails principal, @RequestParam("nombreUsuario") String nombreUsuario,
            @RequestParam("pageNumber") int pageNumber, @RequestParam("pageSize") int pageSize,
            @RequestParam("sortField") String sortfield, @RequestParam("busqueda") String busqueda) {

        String usuarioLogin = principal != null ? principal.getUsername() : "";
        ReviewUsuarioDTOPaginado resultado = reviewService.recuperarReviewsUsuario(usuarioLogin, nombreUsuario,
                pageNumber, pageSize, sortfield, busqueda);

        return ResponseEntity.ok(resultado);
    }

    @GetMapping("/populares")
    public ResponseEntity<ReviewPopularDTOPaginado> obtenerReviewsPopulares(
            @RequestParam(defaultValue = "0") int pageNumber, @RequestParam(defaultValue = "6") int pageSize,
            @RequestParam(defaultValue = "Ultimo mes") String periodo) {

        return ResponseEntity.ok(reviewService.recuperarReviewsPopulares(pageNumber, pageSize, periodo));
    }

}
