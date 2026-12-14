package proyecto.backend.Entidades;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name="actividades")
public class Actividad {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_usuario")
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name = "id_libro")
    private Libro libro;
    @Column(name="tipo")
    private String tipo;
    @Column(name="estado")
    private String estado;
    @Column(name="puntuacion")
    private Float puntuacion;
    @Column(name="texto_review")
    private String textoReview;
    @Column(name="fecha_actividad")
    private LocalDateTime fechaActividad;


    public Actividad() {
    }

    public Actividad(Long id, Usuario usuario, String tipo, String estado, Libro libro, Float puntuacion, String textoReview, LocalDateTime fechaActividad) {
        this.id = id;
        this.usuario = usuario;
        this.tipo = tipo;
        this.estado=estado;
        this.libro = libro;
        this.puntuacion = puntuacion;
        this.textoReview = textoReview;
        this.fechaActividad = fechaActividad;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public Libro getLibro() {
        return libro;
    }

    public void setLibro(Libro libro) {
        this.libro = libro;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Float getPuntuacion() {
        return puntuacion;
    }

    public void setPuntuacion(Float puntuacion) {
        this.puntuacion = puntuacion;
    }

    public String getTextoReview() {
        return textoReview;
    }

    public void setTextoReview(String textoReview) {
        this.textoReview = textoReview;
    }

    public LocalDateTime getFechaActividad() {
        return fechaActividad;
    }

    public void setFechaActividad(LocalDateTime fechaActividad) {
        this.fechaActividad = fechaActividad;
    }
}
