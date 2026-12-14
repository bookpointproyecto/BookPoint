package proyecto.backend.Controladores;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import proyecto.backend.DTOs.Actividad.ActividadDTOPaginado;

import proyecto.backend.Servicios.ActividadService;



@RestController
@RequestMapping("/api/actividad")
public class ActividadController {
    ActividadService actividadService;

    public ActividadController(ActividadService actividadService) {
        this.actividadService = actividadService;
    }

    @GetMapping
    public ResponseEntity<ActividadDTOPaginado> recuperarActividades(@AuthenticationPrincipal UserDetails principal,
                                                                     @RequestParam("pageNumber")int pageNumber,
                                                                     @RequestParam("pageSize")int pageSize){
        String usuarioLogin=principal!=null?principal.getUsername():"";
        ActividadDTOPaginado resultado=actividadService.recuperarActividades(usuarioLogin,pageNumber,pageSize);
        return ResponseEntity.ok(resultado);
    }
}
