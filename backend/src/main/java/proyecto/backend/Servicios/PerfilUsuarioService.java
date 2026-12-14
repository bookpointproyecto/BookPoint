package proyecto.backend.Servicios;

import jakarta.transaction.Transactional;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import proyecto.backend.DTOs.Perfil.PerfilCompletoDTO;
import proyecto.backend.DTOs.Perfil.UsuarioPopularDTO;
import proyecto.backend.DTOs.Perfil.UsuarioPopularDTOPaginado;
import proyecto.backend.DTOs.Usuario.UsuarioInfoDTO;
import proyecto.backend.Entidades.PerfilUsuario;
import proyecto.backend.Entidades.SeguimientosId;
import proyecto.backend.Entidades.Usuario;
import proyecto.backend.Excepciones.RecursoNoEncontradoException;
import proyecto.backend.Repositorios.BibliotecaRepository;
import proyecto.backend.Repositorios.PerfilUsuarioRepository;
import proyecto.backend.Repositorios.ReviewRepository;
import proyecto.backend.Repositorios.SeguimientosRepository;
import proyecto.backend.Repositorios.UsuarioRepository;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class PerfilUsuarioService {
    UsuarioService usuarioService;
    UsuarioRepository usuarioRepository;
    PerfilUsuarioRepository perfilUsuarioRepository;
    BibliotecaService bibliotecaService;
    SeguimientosRepository seguimientosRepository;
    BibliotecaRepository bibliotecaRepository;
    ReviewRepository reviewRepository;

    public PerfilUsuarioService(UsuarioService usuarioService, UsuarioRepository usuarioRepository,
            PerfilUsuarioRepository perfilUsuarioRepository, BibliotecaService bibliotecaService,
            SeguimientosRepository seguimientosRepository, BibliotecaRepository bibliotecaRepository,
            ReviewRepository reviewRepository) {
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;
        this.perfilUsuarioRepository = perfilUsuarioRepository;
        this.bibliotecaService = bibliotecaService;
        this.seguimientosRepository = seguimientosRepository;
        this.bibliotecaRepository = bibliotecaRepository;
        this.reviewRepository = reviewRepository;
    }

    public PerfilCompletoDTO recuperarDatos(String nombreUsuario, String usuarioLogin) {

        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);

        Optional<Usuario> loginOpcional = usuarioRepository.findByNombreUsuario(usuarioLogin);

        PerfilUsuario perfil = perfilUsuarioRepository.findById(usuario.getId())
                .orElseThrow(() -> new RecursoNoEncontradoException(("No existe el perfil del usuario")));

        PerfilCompletoDTO resultado = bibliotecaService.recuperarEstadisticasLibros(usuario.getId());

        resultado.setNumeroSeguidores(seguimientosRepository.contarSeguidores(usuario.getId()));
        resultado.setNumeroSiguiendo(seguimientosRepository.contarSiguiendo(usuario.getId()));

        resultado.setFechaRegistro(usuario.getFechaRegistro());

        resultado.setImagenPerfil(perfil.getImagenPerfil());
        resultado.setNombre(usuario.getNombre());
        resultado.setNombreUsuario(usuario.getNombreUsuario());
        resultado.setDescripcion(perfil.getDescripcion());

        if (loginOpcional.isPresent()) {

            SeguimientosId id = new SeguimientosId(loginOpcional.get().getId(), usuario.getId());
            resultado.setUserFollow(seguimientosRepository.existsById(id));

        }

        return resultado;
    }

    public UsuarioInfoDTO recuperarDatosPerfil(String nombreUsuario) {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        PerfilUsuario perfil = perfilUsuarioRepository.findById(usuario.getId())
                .orElseThrow(() -> new RecursoNoEncontradoException(("No existe el perfil del usuario")));
        return new UsuarioInfoDTO(usuario.getNombre(), perfil.getDescripcion(), perfil.getImagenPerfil());
    }

    @Transactional
    public UsuarioInfoDTO actualizarPerfil(String nombre, String descripcion, MultipartFile imagenPerfil,
            String nombreUsuario) throws IOException {
        Usuario usuario = usuarioService.buscarUsuarioPorNombre(nombreUsuario);
        usuario.setNombre(nombre);
        usuarioRepository.save(usuario);

        PerfilUsuario perfilUsuario = perfilUsuarioRepository.findById(usuario.getId())
                .orElseThrow(() -> new RecursoNoEncontradoException(("No existe el perfil del usuario")));

        if (imagenPerfil != null && !imagenPerfil.isEmpty()) {
            Path path = Path.of("uploads/perfiles");
            if (!Files.exists(path)) {
                Files.createDirectories(path);
            }
            String rutaAnterior = perfilUsuario.getImagenPerfil();

            String originalName = imagenPerfil.getOriginalFilename();
            String extension = ".jpg";

            if (originalName != null) {
                int index = originalName.lastIndexOf('.');
                if (index > 0) {
                    extension = originalName.substring(index);
                }
            }

            String fileName = UUID.randomUUID() + extension;

            Path filePath = path.resolve(fileName);
            Files.copy(imagenPerfil.getInputStream(), filePath);

            String rutaNueva = "/media/perfiles/" + fileName;

            perfilUsuario.setImagenPerfil(rutaNueva);
            if (rutaAnterior != null) {
                String nombreAnterior = rutaAnterior.substring(rutaAnterior.lastIndexOf('/') + 1);
                Path archivoAnterior = path.resolve(nombreAnterior);

                Files.deleteIfExists(archivoAnterior);
            }
        }

        perfilUsuario.setDescripcion(descripcion);
        PerfilUsuario nuevo = perfilUsuarioRepository.save(perfilUsuario);

        return new UsuarioInfoDTO(usuario.getNombre(), nuevo.getDescripcion(), nuevo.getImagenPerfil());

    }

    public List<UsuarioPopularDTO> recuperarUsuariosPopulares() {

        Pageable pageable = PageRequest.of(0, 5);
        List<Object[]> topUsuarios = perfilUsuarioRepository.obtenerUsuariosMasSeguidos(pageable);

        if (topUsuarios.isEmpty()) {
            return List.of();
        }

        List<Long> idUsuarios = new ArrayList<>();
        for (Object[] fila : topUsuarios) {
            Long idUsuario = (Long) fila[0];
            idUsuarios.add(idUsuario);
        }

        List<Object[]> listaLibros = bibliotecaRepository.totalLibrosUsuarios(idUsuarios);
        List<Object[]> listaReviews = reviewRepository.totalReviewsUsuarios(idUsuarios);

        List<UsuarioPopularDTO> resultado = new ArrayList<>();
        for (Object[] usuario : topUsuarios) {
            UsuarioPopularDTO usuarioPopularDTO = new UsuarioPopularDTO();
            Long id = (Long) usuario[0];
            String nombreUsuario = (String) usuario[1];
            String nombre = (String) usuario[2];
            String imagenPerfil = (String) usuario[3];
            Long numeroSeguidores = (Long) usuario[4];

            Long totalLibros = 0L;
            Long totalReviews = 0L;
            for (Object[] libro : listaLibros) {
                if (((Long) libro[0]).equals(id)) {
                    totalLibros = (Long) libro[1];
                    break;
                }
            }
            for (Object[] review : listaReviews) {
                if (((Long) review[0]).equals(id)) {
                    totalReviews = (Long) review[1];
                    break;
                }
            }
            usuarioPopularDTO.setNombreUsuario(nombreUsuario);
            usuarioPopularDTO.setNombre(nombre);
            usuarioPopularDTO.setImagenPerfil(imagenPerfil);
            usuarioPopularDTO.setTotalLibros(totalLibros);
            usuarioPopularDTO.setTotalReviews(totalReviews);
            usuarioPopularDTO.setTotalSeguidores(numeroSeguidores);

            resultado.add(usuarioPopularDTO);

        }
        return resultado;

    }

    public UsuarioPopularDTOPaginado recuperarUsuariosPopularesPaginados(int pageNumber, int pageSize, String periodo) {
        LocalDateTime fechaInicio = switch (periodo) {
        case "3 meses" -> LocalDateTime.now().minusMonths(3);
        case "1 año" -> LocalDateTime.now().minusYears(1);
        case "Desde siempre" -> null;
        default -> LocalDateTime.now().minusDays(30);
        };

        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        Slice<Object[]> sliceUsuarios = perfilUsuarioRepository.obtenerUsuariosMasSeguidosPorPeriodo(fechaInicio,
                pageable);
        List<Object[]> topUsuarios = sliceUsuarios.getContent();

        if (topUsuarios.isEmpty()) {
            return new UsuarioPopularDTOPaginado(List.of(), sliceUsuarios.getNumber(), sliceUsuarios.isLast());
        }

        List<Long> idUsuarios = new ArrayList<>();
        for (Object[] fila : topUsuarios) {
            idUsuarios.add((Long) fila[0]);
        }

        List<Object[]> listaLibros = bibliotecaRepository.totalLibrosUsuarios(idUsuarios);
        List<Object[]> listaReviews = reviewRepository.totalReviewsUsuarios(idUsuarios);

        List<UsuarioPopularDTO> resultado = new ArrayList<>();
        for (Object[] usuario : topUsuarios) {
            UsuarioPopularDTO usuarioPopularDTO = new UsuarioPopularDTO();
            Long id = (Long) usuario[0];
            String nombreUsuario = (String) usuario[1];
            String nombre = (String) usuario[2];
            String imagenPerfil = (String) usuario[3];
            Long numeroSeguidores = (Long) usuario[4];

            Long totalLibros = 0L;
            Long totalReviews = 0L;
            for (Object[] libro : listaLibros) {
                if (((Long) libro[0]).equals(id)) {
                    totalLibros = (Long) libro[1];
                    break;
                }
            }
            for (Object[] review : listaReviews) {
                if (((Long) review[0]).equals(id)) {
                    totalReviews = (Long) review[1];
                    break;
                }
            }

            usuarioPopularDTO.setNombreUsuario(nombreUsuario);
            usuarioPopularDTO.setNombre(nombre);
            usuarioPopularDTO.setImagenPerfil(imagenPerfil);
            usuarioPopularDTO.setTotalLibros(totalLibros);
            usuarioPopularDTO.setTotalReviews(totalReviews);
            usuarioPopularDTO.setTotalSeguidores(numeroSeguidores);

            resultado.add(usuarioPopularDTO);
        }

        return new UsuarioPopularDTOPaginado(resultado, sliceUsuarios.getNumber(), sliceUsuarios.isLast());
    }

}
