package proyecto.backend.Servicios;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import proyecto.backend.Entidades.ReviewLike;
import proyecto.backend.Entidades.ReviewLikeId;
import proyecto.backend.Entidades.Usuario;
import proyecto.backend.Repositorios.ReviewLikeRepository;

import java.util.List;
import java.util.Optional;

@Service
public class ReviewLikeService {
    ReviewLikeRepository reviewLikeRepository;
    UsuarioService usuarioService;

    public ReviewLikeService(ReviewLikeRepository reviewLikeRepository, UsuarioService usuarioService) {
        this.reviewLikeRepository = reviewLikeRepository;
        this.usuarioService = usuarioService;
    }

    @Transactional
    public boolean guadarLike(Long idReview, String username) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(username);
        ReviewLikeId id = new ReviewLikeId(usuario.getId(), idReview);
        if (reviewLikeRepository.existsById(id)) {
            return false;
        }

        ReviewLike nuevo = new ReviewLike(id);
        reviewLikeRepository.save(nuevo);
        return true;

    }

    @Transactional
    public boolean eliminarLike(Long idReview, String username) {

        Usuario usuario = usuarioService.buscarUsuarioPorNombre(username);

        ReviewLikeId id = new ReviewLikeId(usuario.getId(), idReview);

        Optional<ReviewLike> like = reviewLikeRepository.findById(id);

        if (like.isEmpty()) {
            return false;
        }

        reviewLikeRepository.delete(like.get());

        return true;
    }

}
