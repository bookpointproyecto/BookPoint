package proyecto.backend.Excepciones.DTO;

import java.util.ArrayList;
import java.util.List;

public class ErrorRespuestaDTO {

    private String mensaje;
    private List<ErrorCampoDTO> errores;

    public ErrorRespuestaDTO() {
    }

    public ErrorRespuestaDTO(String mensaje, List<ErrorCampoDTO> errores) {
        this.mensaje = mensaje;
        this.errores = errores;
    }

    public ErrorRespuestaDTO(String mensaje) {
        this.mensaje = mensaje;
        this.errores = new ArrayList<>();
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public List<ErrorCampoDTO> getErrores() {
        return errores;
    }

    public void setErrores(List<ErrorCampoDTO> errores) {
        this.errores = errores;
    }
}
