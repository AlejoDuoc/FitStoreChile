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

#### RF01 - Autenticación y Autorización Basada en Roles
- El sistema autentica usuarios mediante credenciales en `/api/auth/login` retornando un token JWT firmado.
- Los endpoints del backend validan los roles asignados (`ROLE_ADMIN`, `ROLE_VENDEDOR`, `ROLE_CLIENTE`).
- Se provee renovación de credenciales mediante el endpoint `/api/auth/refresh`.

#### RF02 - Catálogo de Productos y Fichas Técnicas
- El catálogo expone 30 artículos oficiales categorizados en Ropa Deportiva, Suplementos y Accesorios.
- El Vendedor y Administrador pueden inspeccionar la ficha técnica y stock real de cada artículo.

#### RF03 - Carrito de Compras con Detalle Impositivo
- Agrupa productos y calcula en tiempo real el monto total.
- Muestra el desglose de **Subtotal Neto (sin IVA)** y el **IVA (19% Legal en Chile)**.
- Aplica el descuento automático del 20% para estudiantes de Duoc UC.

#### RF04 - Formulario de Checkout y Datos de Entrega
- El cliente debe ingresar su nombre, correo, teléfono y dirección de entrega completa (calle, número, depto, comuna, ciudad).
- Selección de método de pago (Tarjeta de Crédito / Débito vía Webpay o Transferencia Bancaria).
- Permite la simulación de transacción fallida para comprobación de errores bancarios.

#### RF05 - Vista de Compra Exitosa
- Muestra el resumen de la orden confirmada con número identificador, desglose de ítems, dirección de despacho, método de pago y montos netos/IVA/total.
- Confirma la reserva y descuento inmediato de stock físico en la base de datos MySQL.

#### RF06 - Vista de Compra Fallida
- Despliega mensaje explícito de rechazo de pago (fondos insuficientes o timeout con el emisor bancario).
- Mantiene preservados los productos en el carrito para permitir el reintento de pago.

#### RF07 - Panel de Supervisión para el Vendedor
- Vista exclusiva en `/ventas` que despliega el histórico de órdenes (fecha, cliente, total y estado).
- Permite abrir el detalle de cada orden y consultar las fichas de los productos sin opciones de alteración.

---

### 4. Requerimientos No Funcionales (RNF)

- **RNF01 - Rendimiento y Tiempos de Respuesta:** Tiempos de compilación y empaquetado inferiores a 2 segundos mediante Vite y respuestas de API REST < 100 ms.
- **RNF02 - Seguridad:** Contraseñas encriptadas con algoritmo BCrypt y autenticación Stateless mediante cabeceras `Authorization: Bearer <token>`.
- **RNF03 - Arquitectura y Desacople:** Separación estricta entre capa Frontend (puerto 5173) y Backend (puerto 8080) comunicados mediante JSON vía CORS.
- **RNF04 - Confiabilidad y Cobertura de Pruebas:** Pruebas unitarias automatizadas con Karma, Jasmine y Chrome Headless con 100% de éxito en ejecución.
