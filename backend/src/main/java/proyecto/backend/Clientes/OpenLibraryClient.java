package proyecto.backend.Clientes;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import proyecto.backend.DTOs.Api.LibroDetalleDTO;
import tools.jackson.databind.JsonNode;

import java.util.concurrent.CompletableFuture;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.web.util.UriBuilder;
import proyecto.backend.DTOs.*;

import proyecto.backend.DTOs.Api.OpenLibraryEdition;
import proyecto.backend.DTOs.Api.OpenLibrarySearchResponse;
import proyecto.backend.DTOs.Api.OpenLibraryWork;
import proyecto.backend.DTOs.React.LibroResumenDTO;
import proyecto.backend.Entidades.Libro;
import proyecto.backend.Repositorios.ListaLibroRepository;

import java.util.ArrayList;
import java.util.List;

@Component
public class OpenLibraryClient {

    private final RestClient restClient;
    private final ListaLibroRepository listaLibroRepository;

    public OpenLibraryClient(RestClient.Builder restClientBuilder, ListaLibroRepository listaLibroRepository) {
        this.restClient = restClientBuilder.baseUrl("https://openlibrary.org").build();
        this.listaLibroRepository = listaLibroRepository;
    }

    public LibroDetalleDTO obtenerDetalleOpenLibrary(String idObra, String idEdicion) {

        long inicio = System.nanoTime();

        CompletableFuture<JsonNode> futuraEdicion = CompletableFuture
                .supplyAsync(() -> restClient.get().uri("/books/{id}.json", idEdicion).retrieve().body(JsonNode.class));

        CompletableFuture<JsonNode> futuraObra = CompletableFuture
                .supplyAsync(() -> restClient.get().uri("/works/{id}.json", idObra).retrieve().body(JsonNode.class));

        JsonNode edicion = futuraEdicion.join();
        JsonNode obra = futuraObra.join();

        String fecha = normalizarFechaPublicacion(leerTexto(edicion, "publish_date"));
        Integer paginas = extraerNumeroPaginas(edicion);
        String descripcion = leerDescripcion(obra);

        return new LibroDetalleDTO(fecha, paginas, descripcion, null, null, null);
    }

    private String leerTexto(JsonNode nodo, String campo) {
        JsonNode valor = nodo.get(campo);

        if (valor == null || valor.isNull()) {
            return null;
        }

        String texto = valor.asText();
        return texto.isBlank() ? null : texto;
    }

    private String leerDescripcion(JsonNode obra) {
        JsonNode valor = obra.get("description");

        if (valor == null || valor.isNull()) {
            return null;
        }

        if (valor.isTextual()) {
            return valor.asText();
        }

        if (valor.isObject()) {
            return leerTexto(valor, "value");
        }

        return null;
    }

    private Integer extraerNumeroPaginas(JsonNode edicion) {
        JsonNode numero = edicion.get("number_of_pages");

        if (numero != null && numero.canConvertToInt()) {
            return numero.asInt();
        }

        String paginacion = leerTexto(edicion, "pagination");

        if (paginacion == null) {
            return null;
        }

        Matcher matcher = Pattern.compile("(?i)(\\d+)\\s*(?:pages?|p\\.?)").matcher(paginacion);

        Integer paginas = null;

        while (matcher.find()) {
            paginas = Integer.valueOf(matcher.group(1));
        }

        return paginas;
    }

    private String normalizarFechaPublicacion(String fecha) {
        if (fecha == null || fecha.isBlank()) {
            return null;
        }

        Matcher matcher = Pattern.compile("\\b\\d{4}\\b").matcher(fecha);

        return matcher.find() ? matcher.group() : null;
    }

    public OpenLibrarySearchResponse probarBusqueda(String texto) {
        return restClient.get().uri(uriBuilder -> {
            var uri = uriBuilder.path("/search.json").queryParam("title", texto).queryParam("limit", 5).queryParam(
                    "fields",
                    "key,title,author_name,cover_i,editions,editions.key,editions.title,editions.language,editions.cover_i")
                    .queryParam("lang", "es").build();
            return uri;
        }).retrieve().body(OpenLibrarySearchResponse.class);
    }

    public List<LibroResumenDTO> buscarSugerencias(String texto) {
        OpenLibrarySearchResponse respuesta = probarBusqueda(texto);

        List<LibroResumenDTO> libros = new ArrayList<>();
        for (OpenLibraryWork obra : respuesta.getDocs()) {
            String obraId = obra.getKey();
            if (obraId != null && !obraId.isEmpty()) {
                obraId = obraId.substring("/works/".length());
            }
            OpenLibraryEdition edicion = obra.getEditions().getDocs().getFirst();
            String edicionId = edicion.getKey();
            if (edicionId != null && !edicionId.isEmpty()) {
                edicionId = edicionId.substring("/books/".length());
            }
            String autor = "Autor desconocido";
            if (obra.getAuthorName() != null && !obra.getAuthorName().isEmpty()) {
                autor = obra.getAuthorName().getFirst();
            }
            String cover = "";
            if (edicion.getCoverId() != null) {
                cover = "https://covers.openlibrary.org/b/id/" + edicion.getCoverId() + "-M.jpg";
            }

            LibroResumenDTO libro = new LibroResumenDTO(obraId, edicionId, edicion.getTitle(), autor, cover);
            libros.add(libro);
        }
        return libros;
    }

    public LibroResumenDTOPaginado resultadosExplorar(String genero, String ordenacion, int pagina, int limite,
            String busqueda) {

        String consulta = (genero != null && !genero.isBlank()) ? "subject_key:" + genero + " AND language:spa"
                : "language:spa";

        OpenLibrarySearchResponse respuesta = restClient.get().uri((uriBuilder -> {
            UriBuilder builder = uriBuilder.path("/search.json").queryParam("q", consulta)
                    .queryParam("sort", ordenacion).queryParam("page", pagina).queryParam("limit", limite)
                    .queryParam("fields",
                            "key,title,author_name,cover_i,editions,editions.key,editions.title,editions.language,editions.cover_i");

            if (busqueda != null && !busqueda.isBlank()) {
                builder.queryParam("title", busqueda.trim());
            }

            return builder.build();
        })).retrieve().body(OpenLibrarySearchResponse.class);

        List<LibroResumenDTO> libros = new ArrayList<>();

        for (OpenLibraryWork obra : respuesta.getDocs()) {
            String obraId = obra.getKey();
            if (obraId != null && !obraId.isEmpty()) {
                obraId = obraId.substring("/works/".length());
            }
            OpenLibraryEdition edicion = obra.getEditions().getDocs().getFirst();
            String edicionId = edicion.getKey();
            if (edicionId != null && !edicionId.isEmpty()) {
                edicionId = edicionId.substring("/books/".length());
            }
            String autor = "Autor desconocido";
            if (obra.getAuthorName() != null && !obra.getAuthorName().isEmpty()) {
                autor = obra.getAuthorName().get(0);
            }
            String cover = "";
            if (edicion.getCoverId() != null) {
                cover = "https://covers.openlibrary.org/b/id/" + edicion.getCoverId() + "-L.jpg";// cambien de m a l
            } else if (obra.getCoverId() != null) {
                cover = "https://covers.openlibrary.org/b/id/" + obra.getCoverId() + "-L.jpg";
            }

            LibroResumenDTO libro = new LibroResumenDTO(obraId, edicionId, edicion.getTitle(), autor, cover);
            libros.add(libro);

        }
        return new LibroResumenDTOPaginado(libros, respuesta.getNumFound());

    }

    public List<LibroResumenDTO> recuperarSugerenciasLista(Long idLista, String busqueda, int pagina, int limite,
            String nombreUsuario) {

        OpenLibrarySearchResponse respuesta = restClient.get().uri((uriBuilder -> {
            UriBuilder builder = uriBuilder.path("/search.json").queryParam("sort", "rating").queryParam("page", pagina)
                    .queryParam("limit", limite).queryParam("lang", "es").queryParam("fields",
                            "key,title,author_name,cover_i,editions,editions.key,editions.title,editions.language,editions.cover_i");

            if (busqueda != null && !busqueda.isBlank()) {
                builder.queryParam("title", busqueda.trim());
            }

            return builder.build();
        })).retrieve().body(OpenLibrarySearchResponse.class);

        List<LibroResumenDTO> libros = new ArrayList<>();

        for (OpenLibraryWork obra : respuesta.getDocs()) {
            String obraId = obra.getKey();
            if (obraId != null && !obraId.isEmpty()) {
                obraId = obraId.substring("/works/".length());
            }
            OpenLibraryEdition edicion = obra.getEditions().getDocs().getFirst();
            String edicionId = edicion.getKey();
            if (edicionId != null && !edicionId.isEmpty()) {
                edicionId = edicionId.substring("/books/".length());
            }
            String autor = "Autor desconocido";
            if (obra.getAuthorName() != null && !obra.getAuthorName().isEmpty()) {
                autor = obra.getAuthorName().get(0);
            }
            String cover = "";
            if (edicion.getCoverId() != null) {
                cover = "https://covers.openlibrary.org/b/id/" + edicion.getCoverId() + "-L.jpg";// cambien de m a l
            } else if (obra.getCoverId() != null) {
                cover = "https://covers.openlibrary.org/b/id/" + obra.getCoverId() + "-L.jpg";
            }

            LibroResumenDTO libro = new LibroResumenDTO(obraId, edicionId, edicion.getTitle(), autor, cover);
            libros.add(libro);

        }
        List<Libro> librosLista = listaLibroRepository.findLibrosByListaId(idLista);
        ;

        for (Libro l : librosLista) {
            libros.removeIf(led -> l.getIdObra().equals(led.getIdObra()));
        }

        return libros;
    }
}
