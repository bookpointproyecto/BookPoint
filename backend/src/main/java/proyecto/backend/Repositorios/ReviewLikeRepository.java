package proyecto.backend.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import proyecto.backend.Entidades.ReviewLike;
import proyecto.backend.Entidades.ReviewLikeId;

import java.util.List;

public interface ReviewLikeRepository extends JpaRepository<ReviewLike, ReviewLikeId> {

    @Query("""
                SELECT rl.id.reviewId
                FROM ReviewLike rl
                WHERE rl.id.usuarioId = :idUsuario
            """)
    List<Long> recuperarIdsReviewsConLike(Long idUsuario);

    @Query("""
            SELECT count(rl) FROM ReviewLike rl WHERE rl.id.reviewId=:reviewId
            """)
    Long recuperarLikesReview(@Param("reviewId") Long reviewId);

}
