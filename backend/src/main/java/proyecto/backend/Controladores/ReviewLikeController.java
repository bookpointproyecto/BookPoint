package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import proyecto.backend.Servicios.ReviewLikeService;

@RestController
@RequestMapping("/api/likes")
public class ReviewLikeController {
    ReviewLikeService reviewLikeService;
    public ReviewLikeController(ReviewLikeService reviewLikeService){
        this.reviewLikeService=reviewLikeService;
    }

    @PostMapping("/guardar")
    public ResponseEntity<?> guardarLike(@RequestParam Long idReview, @AuthenticationPrincipal UserDetails principal){
        String nombreUsuario = principal != null
                ? principal.getUsername()
                : null;
        if(reviewLikeService.guadarLike(idReview,nombreUsuario)) {
            return ResponseEntity.ok("Like guardado correctamente");
        }else{
            return ResponseEntity.badRequest().build();
        }

    }
    @DeleteMapping("/borrar")
    public ResponseEntity<?> borrarLike(@RequestParam Long idReview, @AuthenticationPrincipal UserDetails principal){
        String nombreUsuario = principal != null
                ? principal.getUsername()
                : null;
        if(reviewLikeService.eliminarLike(idReview,nombreUsuario)) {
            return ResponseEntity.ok("Like eliminado correctamente");
        }else{
            return ResponseEntity.badRequest().build();
        }

    }

}
