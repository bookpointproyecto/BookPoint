package proyecto.backend.Excepciones.DTO;

public class ErrorCampoDTO {
    private String campo;
    private String mensaje;

    public ErrorCampoDTO() {
    }

    public ErrorCampoDTO(String campo, String mensaje) {
        this.campo = campo;
        this.mensaje = mensaje;
    }

    public String getCampo() {
        return campo;
    }

    public void setCampo(String campo) {
        this.campo = campo;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }
}
