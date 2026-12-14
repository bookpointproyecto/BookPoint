package proyecto.backend.Seguridad;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.web.SecurityFilterChain;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

@Configuration
public class SecurityConfig {

        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http,
                        JwtUserAuthenticationConverter jwtUserAuthenticationConverter) throws Exception {

                http.csrf(csrf -> csrf.disable())

                                .sessionManagement(session -> session
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                                .authorizeHttpRequests(auth -> auth.requestMatchers("/api/auth/**").permitAll()

                                                .requestMatchers("/api/libros/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/api/colecciones/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/media/perfiles/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/api/perfil/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/api/biblioteca/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/api/listas/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/api/reviews/**").permitAll()

                                                .requestMatchers(HttpMethod.GET, "/api/follows/**").permitAll()

                                                .anyRequest().authenticated())

                                .oauth2ResourceServer(oauth2 -> oauth2.jwt(
                                                jwt -> jwt.jwtAuthenticationConverter(jwtUserAuthenticationConverter)));

                return http.build();
        }

        @Bean
        public PasswordEncoder passwordEncoder() {
                return new BCryptPasswordEncoder();
        }

        @Bean
        public AuthenticationManager authenticationManager(UserDetailsService userDetailsService,
                        PasswordEncoder passwordEncoder) {

                DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);

                provider.setPasswordEncoder(passwordEncoder);

                return new ProviderManager(provider);
        }

        @Bean
        public SecretKey jwtSecretKey(@Value("${security.jwt.clave}") String clave) {

                byte[] claveBytes = Base64.getDecoder().decode(clave);

                return new SecretKeySpec(claveBytes, "HmacSHA256");
        }

        @Bean
        public JwtEncoder jwtEncoder(SecretKey clave) {
                return NimbusJwtEncoder.withSecretKey(clave).algorithm(MacAlgorithm.HS256).build();
        }

        @Bean
        public JwtDecoder jwtDecoder(SecretKey clave) {
                return NimbusJwtDecoder.withSecretKey(clave).macAlgorithm(MacAlgorithm.HS256).build();
        }

}
