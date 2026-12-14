package proyecto.backend.Excepciones;

public class CampoDuplicadoException extends RuntimeException {

    private final String campo;

    public CampoDuplicadoException(String campo, String mensaje) {
        super(mensaje);
        this.campo = campo;
    }

    public String getCampo() {
        return campo;
    }
}