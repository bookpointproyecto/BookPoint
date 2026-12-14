package proyecto.backend.Entidades;

import jakarta.persistence.*;

@Entity
@Table(name = "reviews_megusta")
public class ReviewLike {

    @EmbeddedId
    private ReviewLikeId id;

    public ReviewLike() {
    }

    public ReviewLike(ReviewLikeId id) {
        this.id = id;
    }

    public ReviewLikeId getId() {
        return id;
    }

    public void setId(ReviewLikeId id) {
        this.id = id;
    }
}
