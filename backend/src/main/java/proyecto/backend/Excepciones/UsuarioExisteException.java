package proyecto.backend.Excepciones;

public class UsuarioExisteException extends RuntimeException{

    public UsuarioExisteException(){
        super("El nombre de usuario ya está registrado");
    }
}
