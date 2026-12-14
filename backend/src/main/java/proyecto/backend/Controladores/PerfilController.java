package proyecto.backend.Controladores;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import proyecto.backend.DTOs.Perfil.PerfilCompletoDTO;
import proyecto.backend.DTOs.Perfil.UsuarioPopularDTO;
import proyecto.backend.DTOs.Perfil.UsuarioPopularDTOPaginado;
import proyecto.backend.DTOs.Usuario.UsuarioInfoDTO;
import proyecto.backend.Servicios.PerfilUsuarioService;
import proyecto.backend.Servicios.UsuarioService;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/perfil")
public class PerfilController {
    PerfilUsuarioService perfilUsuarioService;
    UsuarioService usuarioService;

    public PerfilController(PerfilUsuarioService perfilUsuarioService, UsuarioService usuarioService) {
        this.perfilUsuarioService = perfilUsuarioService;
        this.usuarioService = usuarioService;
    }

    @GetMapping("/{nombreUsuario}")
    public ResponseEntity<PerfilCompletoDTO> recuperarDatosPerfil(@PathVariable("nombreUsuario") String nombreUsuario,
            @AuthenticationPrincipal UserDetails principal) {

        String usuarioLogin = principal != null ? principal.getUsername() : "";

        PerfilCompletoDTO resultado = perfilUsuarioService.recuperarDatos(nombreUsuario, usuarioLogin);
        return ResponseEntity.ok(resultado);

    }

    @GetMapping
    public ResponseEntity<UsuarioInfoDTO> recuperarPerfil(@AuthenticationPrincipal UserDetails principal) {
        String nombreUsuario = principal != null ? principal.getUsername() : "";
        UsuarioInfoDTO info = perfilUsuarioService.recuperarDatosPerfil(nombreUsuario);
        return ResponseEntity.ok(info);
    }

    @PutMapping
    public ResponseEntity<UsuarioInfoDTO> actualizarPerfil(
            @RequestParam @NotBlank(message = "El nombre es obligatorio") @Size(min = 3, max = 25, message = "El nombre debe tener entre 3 y 25 caracteres") String nombre,

            @RequestParam @Size(max = 200, message = "La descripción no puede superar los 200 caracteres") String descripcion,

            @RequestParam(required = false) MultipartFile imagenPerfil,

            @AuthenticationPrincipal UserDetails principal) throws IOException {

        String nombreUsuario = principal != null ? principal.getUsername() : "";
        UsuarioInfoDTO resultado = perfilUsuarioService.actualizarPerfil(nombre, descripcion, imagenPerfil,
                nombreUsuario);
        return ResponseEntity.ok(resultado);

    }

    @DeleteMapping("/borrar")
    public ResponseEntity<?> borrarCuenta(@AuthenticationPrincipal UserDetails principal) {
        String nombreUsuario = principal != null ? principal.getUsername() : "";
        usuarioService.borrarCuenta(nombreUsuario);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/populares")
    public ResponseEntity<List<UsuarioPopularDTO>> obtenerLectoresPopulares() {
        List<UsuarioPopularDTO> lectores = perfilUsuarioService.recuperarUsuariosPopulares();

        return ResponseEntity.ok(lectores);
    }

    @GetMapping("/populares/paginados")
    public ResponseEntity<UsuarioPopularDTOPaginado> obtenerUsuariosPopularesPaginados(
            @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "25") int size,
            @RequestParam(defaultValue = "Ultimo mes") String periodo) {

        UsuarioPopularDTOPaginado resultado = perfilUsuarioService.recuperarUsuariosPopularesPaginados(page, size,
                periodo);
        return ResponseEntity.ok(resultado);
    }

}
