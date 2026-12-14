package proyecto.backend.Configuracion;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Path;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry){
        Path directorioImagenes = Path.of("uploads", "perfiles")
                .toAbsolutePath()
                .normalize();


        String ubicacion = directorioImagenes.toUri().toString();
        if (!ubicacion.endsWith("/")) {
            ubicacion += "/";
        }

        registry.addResourceHandler("/media/perfiles/**")
                .addResourceLocations(ubicacion);
    }
}
