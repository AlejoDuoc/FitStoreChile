package com.fitstore.backend.config;

import com.fitstore.backend.model.Producto;
import com.fitstore.backend.model.Usuario;
import com.fitstore.backend.repository.ProductoRepository;
import com.fitstore.backend.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UsuarioRepository usuarioRepository,
                                      ProductoRepository productoRepository,
                                      PasswordEncoder passwordEncoder) {
        return args -> {
            if (!usuarioRepository.existsByEmail("admin@fitstore.cl")) {
                Usuario admin = new Usuario();
                admin.setNombre("Administrador FitStore");
                admin.setEmail("admin@fitstore.cl");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setEdad(30);
                admin.setRol("ROLE_ADMIN");
                admin.setTieneDescuento(true);
                usuarioRepository.save(admin);
            }

            if (!usuarioRepository.existsByEmail("vendedor@fitstore.cl")) {
                Usuario vendedor = new Usuario();
                vendedor.setNombre("Vendedor FitStore");
                vendedor.setEmail("vendedor@fitstore.cl");
                vendedor.setPassword(passwordEncoder.encode("vendedor123"));
                vendedor.setEdad(28);
                vendedor.setRol("ROLE_VENDEDOR");
                vendedor.setTieneDescuento(false);
                usuarioRepository.save(vendedor);
            }

            if (productoRepository.count() == 0) {
                List<Producto> productos = List.of(
                    new Producto(null, "Polera Oversize Gym", "Ropa Deportiva", 16990, 20,
                        "Algodón peinado de alto gramaje con caída drop-shoulder para máxima comodidad.", "/imagenes/polera-oversize-gym.jpg"),
                    new Producto(null, "Calza Compresión Pro", "Ropa Deportiva", 24990, 20,
                        "Tejido técnico bielástico que mejora el retorno venoso y soporte muscular.", "/imagenes/calza-compresion-pro.jpg"),
                    new Producto(null, "Short Running DryFit", "Ropa Deportiva", 18990, 20,
                        "Secado ultrarrápido con forro interno antirozaduras y bolsillo seguro.", "/imagenes/short-running-dryfit.jpg"),
                    new Producto(null, "Hooded Sweatshirt Heavy", "Ropa Deportiva", 34990, 20,
                        "Polerón térmico con interior polar cepillado para entrenamientos invernales.", "/imagenes/hooded-sweatshirt-heavy.jpg"),
                    new Producto(null, "Crop Top Ergonomico", "Ropa Deportiva", 15990, 20,
                        "Diseño anatomico con compresion zonificada para cero friccion.", "/imagenes/crop-top-seamless.jpg"),
                    new Producto(null, "Short Cargo Entreno", "Ropa Deportiva", 21990, 20,
                        "Bolsillos funcionales reforzados y pretina ajustable de alta resistencia.", "/imagenes/short-cargo-entreno.jpg"),
                    new Producto(null, "Tank Top Muscle", "Ropa Deportiva", 14990, 20,
                        "Sisa amplia y caída atlética diseñada para libertad total de movimiento.", "/imagenes/tank-top-muscle.jpg"),
                    new Producto(null, "Polera Manga Larga Thermal", "Ropa Deportiva", 24990, 20,
                        "Regulación térmica avanzada para sesiones en exteriores y climas fríos.", "/imagenes/polera-manga-larga-thermal.jpg"),
                    new Producto(null, "Joggers Fit Slim", "Ropa Deportiva", 32990, 20,
                        "Corte ahusado con puños elásticos y bolsillos con cremalleras ocultas.", "/imagenes/joggers-fit-slim.jpg"),
                    new Producto(null, "Top Deportivo High Support", "Ropa Deportiva", 22990, 20,
                        "Soporte de alto impacto con tirantes ergonómicos y copas transpirables.", "/imagenes/top-deportivo-high-support.jpg"),

                    new Producto(null, "Proteína Whey Isolate 2kg", "Suplementos", 64990, 20,
                        "Aislado de suero 90% proteína pura por servicio, cero azúcares añadidos.", "/imagenes/proteina-whey-isolate.jpg"),
                    new Producto(null, "Creatina Monohidratada 300g", "Suplementos", 24990, 20,
                        "Creatina micronizada 200 mesh para solubilidad perfecta y fuerza explosiva.", "/imagenes/creatina-monohidratada.jpg"),
                    new Producto(null, "Pre-Workout Explosion 300g", "Suplementos", 27990, 20,
                        "Complejo de beta-alanina, cafeína anhidra y citrulina malato para foco total.", "/imagenes/pre-workout-explosion.jpg"),
                    new Producto(null, "BCAA 2:1:1 400g", "Suplementos", 22990, 20,
                        "Aminoácidos ramificados para acelerar la recuperación y síntesis proteica.", "/imagenes/bcaa.jpg"),
                    new Producto(null, "Multivitamínico Sport 90 caps", "Suplementos", 15990, 20,
                        "Fórmula de micronutrientes optimizada para el desgaste físico de atletas.", "/imagenes/multivitaminico-sport.jpg"),
                    new Producto(null, "Omega 3 Ultra Pure 120 caps", "Suplementos", 18990, 20,
                        "Ácidos grasos EPA/DHA de alta concentración destilados molecularmente.", "/imagenes/omega-3.jpg"),
                    new Producto(null, "Mass Gainer 3kg", "Suplementos", 44990, 20,
                        "Matriz balanceada de carbohidratos complejos y proteínas para fase de volumen.", "/imagenes/mass-gainer.jpg"),
                    new Producto(null, "Glutamina Micronizada 500g", "Suplementos", 21990, 20,
                        "L-glutamina pura para protección muscular y refuerzo del sistema inmune.", "/imagenes/glutamina.jpg"),
                    new Producto(null, "Proteína Vegana 1kg", "Suplementos", 34990, 20,
                        "Fórmula a base de aislado de arveja y arroz con perfil de aminoácidos completo.", "/imagenes/proteina-vegana.jpg"),
                    new Producto(null, "Electrolitos Hydrate 300g", "Suplementos", 16990, 20,
                        "Sodio, magnesio y potasio en proporciones fisiológicas para rehidratación.", "/imagenes/electrolitos.jpg"),

                    new Producto(null, "Cinturón Levantamiento Cuero", "Accesorios", 39990, 20,
                        "Cuero genuino 10mm de espesor con hebilla de acero inoxidable de palanca.", "/imagenes/cinturon-levantamiento.jpg"),
                    new Producto(null, "Straps de Algodón Heavy", "Accesorios", 11990, 20,
                        "Cintas reforzadas con acolchado de neopreno en muñeca para agarre inquebrantable.", "/imagenes/straps-algodon.jpg"),
                    new Producto(null, "Botella Shaker 1 Litro", "Accesorios", 9990, 20,
                        "Libre de BPA con mezclador de rejilla y cierre hermético a prueba de fugas.", "/imagenes/botella-shaker.jpg"),
                    new Producto(null, "Muñequeras Neopreno Pro", "Accesorios", 12990, 20,
                        "Soporte de compresión articular para press banca y levantamientos olímpicos.", "/imagenes/munequeras.jpg"),
                    new Producto(null, "Cuerda de Salto Alta Velocidad", "Accesorios", 11990, 20,
                        "Cable de acero con rodamientos dobles 360° para saltos dobles fluidos.", "/imagenes/cuerda-salto.jpg"),
                    new Producto(null, "Bandas de Resistencia (Set 5)", "Accesorios", 18990, 20,
                        "Látex natural de cinco resistencias graduadas para calentamiento y fuerza.", "/imagenes/bandas-resistencia.jpg"),
                    new Producto(null, "Guantes Gimnasio Grip", "Accesorios", 14990, 20,
                        "Palma antideslizante con ventilación transpirable para protección de callos.", "/imagenes/guantes-gimnasio.jpg"),
                    new Producto(null, "Mochila Deportiva Waterproof", "Accesorios", 36990, 20,
                        "Compartimento estanco para calzado húmedo y múltiples bolsillos tácticos.", "/imagenes/mochila-deportiva.jpg"),
                    new Producto(null, "Rodilleras 7mm Neopreno", "Accesorios", 29990, 20,
                        "Grosor reglamentario para sentadillas profundas y calor articular constante.", "/imagenes/rodilleras.jpg"),
                    new Producto(null, "Magnesio Líquido 250ml", "Accesorios", 8990, 20,
                        "Fórmula de secado en 10 segundos, cero polvo residual y máxima adherencia.", "/imagenes/magnesio-liquido.jpg")
                );

                productoRepository.saveAll(productos);
            }
        };
    }
}
