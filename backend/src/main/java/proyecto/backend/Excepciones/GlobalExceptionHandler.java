package proyecto.backend.Excepciones;

import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.RestClientException;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import proyecto.backend.Excepciones.DTO.ErrorCampoDTO;
import proyecto.backend.Excepciones.DTO.ErrorRespuestaDTO;

import java.io.IOException;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

        @ExceptionHandler(MethodArgumentNotValidException.class)
        public ResponseEntity<ErrorRespuestaDTO> manejarValidaciones(MethodArgumentNotValidException ex) {

                Map<String, ErrorCampoDTO> errores = new LinkedHashMap<>();

                for (FieldError error : ex.getBindingResult().getFieldErrors()) {

                        String campo = error.getField();

                        errores.putIfAbsent(campo, new ErrorCampoDTO(campo, error.getDefaultMessage()));
                }

                ErrorRespuestaDTO respuesta = new ErrorRespuestaDTO("Hay errores en los datos enviados.",
                                new ArrayList<>(errores.values()));

                return ResponseEntity.badRequest().body(respuesta);
        }

        @ExceptionHandler(HandlerMethodValidationException.class)
        public ResponseEntity<ErrorRespuestaDTO> manejarValidacionesParametros(HandlerMethodValidationException ex) {

                Map<String, ErrorCampoDTO> errores = new LinkedHashMap<>();

                for (var resultado : ex.getParameterValidationResults()) {

                        String campo = resultado.getMethodParameter().getParameterName();

                        for (var error : resultado.getResolvableErrors()) {
                                errores.putIfAbsent(campo, new ErrorCampoDTO(campo, error.getDefaultMessage()));
                        }
                }

                ErrorRespuestaDTO respuesta = new ErrorRespuestaDTO("Hay errores en los datos enviados.",
                                new ArrayList<>(errores.values()));

                return ResponseEntity.badRequest().body(respuesta);
        }

        @ExceptionHandler(UsuarioExisteException.class)
        public ResponseEntity<?> manejarUsuarioDuplicado(UsuarioExisteException ex) {

                Map<String, ErrorCampoDTO> errores = new LinkedHashMap<>();

                errores.put("nombreUsuario", new ErrorCampoDTO("nombreUsuario", ex.getMessage()));

                ErrorRespuestaDTO error = new ErrorRespuestaDTO("Error en el register",
                                new ArrayList<>(errores.values()));

                return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
        }

        @ExceptionHandler(RestClientException.class)
        public ResponseEntity<String> manejarErrorApiExterna(RestClientException ex) {

                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                                .body("No se pudieron recuperar los libros. Inténtalo más tarde.");
        }

        @ExceptionHandler(IllegalArgumentException.class)
        public ResponseEntity<String> manejarParametroIncorrecto(IllegalArgumentException ex) {

                return ResponseEntity.badRequest().body(ex.getMessage());
        }

        @ExceptionHandler(DataAccessException.class)
        public ResponseEntity<String> manejarErrorBaseDatos(DataAccessException ex) {

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                .body("No se pudo completar la operación.");
        }

        @ExceptionHandler(AccessDeniedException.class)
        public ResponseEntity<ErrorRespuestaDTO> manejarAccesoDenegado(AccessDeniedException ex) {

                ErrorRespuestaDTO respuesta = new ErrorRespuestaDTO("No tienes permiso para realizar esta operación.");

                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(respuesta);
        }

        @ExceptionHandler(RecursoNoEncontradoException.class)
        public ResponseEntity<String> manejarRecursoNoEncontrado(RecursoNoEncontradoException ex) {

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }

        @ExceptionHandler(CampoDuplicadoException.class)
        public ResponseEntity<ErrorRespuestaDTO> manejarCampoDuplicado(CampoDuplicadoException ex) {

                List<ErrorCampoDTO> errores = new ArrayList<>();

                errores.add(new ErrorCampoDTO(ex.getCampo(), ex.getMessage()));

                ErrorRespuestaDTO respuesta = new ErrorRespuestaDTO("Hay errores en los datos enviados.", errores);

                return ResponseEntity.status(HttpStatus.CONFLICT).body(respuesta);
        }

        @ExceptionHandler(MaxUploadSizeExceededException.class)
        public ResponseEntity<ErrorRespuestaDTO> manejarArchivoDemasiadoGrande(MaxUploadSizeExceededException ex) {

                ErrorCampoDTO error = new ErrorCampoDTO("imagenPerfil", "La imagen no puede superar los 5 MB.");

                ErrorRespuestaDTO respuesta = new ErrorRespuestaDTO("No se pudo actualizar el perfil.", List.of(error));

                return ResponseEntity.status(HttpStatus.PAYLOAD_TOO_LARGE).body(respuesta);
        }

        @ExceptionHandler(IOException.class)
        public ResponseEntity<String> manejarIOException(IOException ex) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("No se pudo actualizar el perfil");
        }

        @ExceptionHandler(BadCredentialsException.class)
        public ResponseEntity<ErrorRespuestaDTO> manejarCredencialesIncorrectas(BadCredentialsException ex) {

                List<ErrorCampoDTO> errores = new ArrayList<>();

                errores.add(new ErrorCampoDTO("login", "Usuario o contraseña incorrectos"));

                ErrorRespuestaDTO respuesta = new ErrorRespuestaDTO("No se pudo iniciar sesión.", errores);

                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(respuesta);
        }

}
