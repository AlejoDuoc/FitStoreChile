# Especificación de Requerimientos de Software (ERS)
## Proyecto: FitStore Chile - Plataforma de Comercio Electrónico
**Asignatura:** DSY1104 - Desarrollo Fullstack II (Evaluación Parcial N° 3)  
**Institución:** Duoc UC  
**Fecha:** Noviembre 2026  
**Versión:** 3.0  

---

### 1. Introducción y Alcance
FitStore Chile es una solución de comercio electrónico de arquitectura desacoplada orientada al equipamiento deportivo, suplementación y accesorios para atletas en Chile. El sistema integra una interfaz Single Page Application (SPA) desarrollada en React 19 y servicios backend RESTful implementados con Spring Boot 3, autenticación con JSON Web Tokens (JWT) y persistencia relacional transaccional en MySQL.

---

### 2. Roles Asociados al Sistema y Matriz de Accesos

| Rol | Alcance de Permisos | Vistas y Accesos Permitidos | Restricciones Estrictas |
| :--- | :--- | :--- | :--- |
| **Administrador** (`ROLE_ADMIN`) | Control total del sistema | Gestión completa de inventario (CRUD productos), panel de stock, supervisión de órdenes de venta, auditoría y métricas. | Ninguna |
| **Vendedor** (`ROLE_VENDEDOR`) | Gestión comercial y supervisión | Visualización del catálogo técnico con fichas de producto (solo lectura) y listado de órdenes de compra con detalle de despacho y montos. | No puede crear, editar, eliminar productos ni alterar el stock físico. |
| **Cliente** (`ROLE_CLIENTE`) | Navegación y compra en la tienda | Visualización de la tienda, carrito con desglose impositivo (IVA 19%), checkout con datos de entrega y pasarela de pago. | Sin acceso a paneles administrativos ni métricas de auditoría interna. |

---

### 3. Requerimientos Funcionales (RF)

- **RF01 - Autenticación y Roles:** Validación de usuarios registrados contra `/api/auth/login` (redirección automática al registro si la cuenta no existe) y renovación con `/api/auth/refresh`.
- **RF02 - Catálogo y Fichas Técnicas:** 30 artículos oficiales con control de stock en tiempo real.
- **RF03 - Carrito de Compras e Impuestos:** Cálculo de Subtotal Neto, IVA (19%) y descuento institucional del 20% para alumnos Duoc UC.
- **RF04 - Checkout y Control de Errores de Pago:** Captura de datos de entrega, validación de tarjeta (número, expiración, CVV) y manejo de rechazo bancario.
- **RF05 - Vista de Compra Exitosa:** Comprobante con N° de orden, dirección de entrega, desglose de ítems e impuestos, y descuento automático de stock.
- **RF06 - Vista de Compra Fallida:** Detalle del rechazo bancario preservando los productos del carrito para reintento.
- **RF07 - Panel de Supervisión para Vendedor:** Listado en tiempo real de órdenes de compra y fichas de producto sin controles de edición.

---

### 4. Requerimientos No Funcionales (RNF)
- **RNF01 - Rendimiento:** Compilación con Vite < 1s y respuestas REST < 100 ms.
- **RNF02 - Seguridad:** Encriptación BCrypt y autenticación Stateless JWT Bearer.
- **RNF03 - Desacople:** Frontend React (puerto 5173) + Backend Spring Boot (puerto 8080) con MySQL.
- **RNF04 - Testing:** Pruebas unitarias automatizadas con Karma, Jasmine y Chrome Headless (100% exitosas).
