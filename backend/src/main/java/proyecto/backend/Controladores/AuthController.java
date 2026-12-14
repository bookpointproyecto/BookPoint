package proyecto.backend.Controladores;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;

import proyecto.backend.DTOs.Auth.AuthResponse;
import proyecto.backend.DTOs.Auth.LoginRequest;
import proyecto.backend.DTOs.Auth.RegistroUsuarioRequest;

import proyecto.backend.Seguridad.JwtService;
import proyecto.backend.Servicios.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;




@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioService usuarioService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    public AuthController(UsuarioService usuarioService,AuthenticationManager authenticationManager,JwtService jwtService) {
        this.usuarioService = usuarioService;
        this.authenticationManager=authenticationManager;
        this.jwtService=jwtService;
    }

    @PostMapping("/registro")
    public ResponseEntity<?> registrar(
            @Valid @RequestBody RegistroUsuarioRequest request) {

        usuarioService.registrarUsuario(
                request.getNombreUsuario(),
                request.getNombre(),
                request.getPassword()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Usuario registrado correctamente");
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {


        Authentication authenticationRequest =
                UsernamePasswordAuthenticationToken.unauthenticated(
                        request.getNombreUsuario(),
                        request.getPassword()
                );
        Authentication authenticationResponse =
                authenticationManager.authenticate(authenticationRequest);

        String token = jwtService.generarToken(authenticationResponse.getName());

        return ResponseEntity.ok(new AuthResponse(token));
    }


}
