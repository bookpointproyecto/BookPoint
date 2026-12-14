package proyecto.backend.Entidades;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class ReviewLikeId implements Serializable {
    @Column(name="id_usuario")
    Long usuarioId;
    @Column(name="id_review")
    Long reviewId;

    public ReviewLikeId() {
    }

    public ReviewLikeId(Long usuarioId, Long reviewId) {
        this.usuarioId = usuarioId;
        this.reviewId = reviewId;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Long getReviewId() {
        return reviewId;
    }

    public void setReviewId(Long reviewId) {
        this.reviewId = reviewId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ReviewLikeId that)) return false;

        return Objects.equals(usuarioId, that.usuarioId)
                && Objects.equals(reviewId, that.reviewId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(usuarioId, reviewId);
    }
}
