# FitStore Chile - E-Commerce Fullstack

Plataforma web de comercio electrónico especializada en ropa deportiva de alto gramaje, suplementación y accesorios de entrenamiento, desarrollada con arquitectura desacoplada para la asignatura **DSY1104 - Desarrollo Fullstack II** de **Duoc UC**.

---

## Tabla de Contenidos

1. [Tecnologías Utilizadas](#tecnologías-utilizadas)
2. [Estructura del Repositorio](#estructura-del-repositorio)
3. [Roles del Sistema y Credenciales](#roles-del-sistema-y-credenciales)
4. [Funcionalidades Principales](#funcionalidades-principales)
5. [Requisitos Previos](#requisitos-previos)
6. [Instalación y Ejecución](#instalación-y-ejecución)
7. [Documentación de APIs (REST + Swagger)](#documentación-de-apis-rest--swagger)
8. [Pruebas Unitarias (Testing)](#pruebas-unitarias-testing)
9. [Documentación Complementaria](#documentación-complementaria)

---

## Tecnologías Utilizadas

### Frontend (`FitStoreChile-frontend`)
- **React 19** + **Vite 8**
- **React Router DOM 7** (navegación SPA y rutas protegidas por rol)
- **React Bootstrap 2** & **Bootstrap 5**
- **Karma 6**, **Jasmine**, **Testing Library** & **Chrome Headless** (pruebas unitarias y cobertura)

### Backend (`FitstoreChile-backend`)
- **Java 17+** (compatible con JDK 21)
- **Spring Boot 3.3.4** (Spring Web, Spring Data JPA, Spring Security, Validation)
- **JWT (JSON Web Tokens)** + **BCrypt** (autenticación stateless y control de acceso por roles)
- **MySQL 8** (base de datos relacional `fitstore_db`)
- **Springdoc OpenAPI / Swagger UI**

---

## Estructura del Repositorio

```text
FitStoreChile/
├── FitstoreChile-backend/       # API REST con Spring Boot 3, JWT y JPA/MySQL
│   ├── src/main/java/com/fitstore/backend/
│   │   ├── config/              # SecurityConfig, SwaggerConfig, DataInitializer (30 productos)
│   │   ├── controller/          # AuthController, ProductoController, OrdenController, UsuarioController
│   │   ├── dto/                 # AuthResponse, LoginRequest, RegistroRequest, OrdenRequest
│   │   ├── model/               # Usuario, Producto, Orden, DetalleOrden
│   │   ├── repository/          # JPA Repositories
│   │   ├── security/            # JwtUtil, JwtAuthFilter
│   │   └── service/             # AuthService, ProductoService, OrdenService
│   ├── src/main/resources/      # application.properties y datos-iniciales.sql
│   ├── mvnw.cmd                 # Maven Wrapper para Windows
│   └── pom.xml
├── FitStoreChile-frontend/      # Aplicación SPA con React 19 + Vite
│   ├── public/imagenes/         # Imágenes de los 30 productos del catálogo
│   ├── src/
│   │   ├── components/          # Home, ProductList, Categorias, Carrito, Checkout,
│   │   │                        # CompraExitosa, CompraFallida, PanelVentas, AdminModal,
│   │   │                        # Login, Registro, Header, Footer, Nosotros
│   │   ├── api.js               # Cliente HTTP fetch conectado a http://localhost:8080/api
│   │   ├── productos.js         # Catálogo base de respaldo (30 productos)
│   │   └── App.jsx              # Enrutamiento, estado global y control de sesión
│   ├── test/                    # Suites de pruebas Jasmine/Karma
│   ├── karma.conf.cjs
│   └── package.json
└── Documentacion/               # Entregables formales del proyecto
    ├── DOCUMENTO_ERS.md
    ├── MANUAL_DE_USUARIO.md
    ├── DOCUMENTO_COBERTURA_TESTING.md
    └── DOCUMENTO_APIS_INTEGRACION.md
```

---

## Roles del Sistema y Credenciales

El sistema implementa control de acceso basado en roles (RBAC) tanto en los endpoints de Spring Security como en las vistas de React:

| Rol | Correo | Contraseña | Accesos y Permisos |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin@fitstore.cl` | `admin123` | Acceso total: gestión CRUD de productos, control de stock físico (`Panel Stock`) y supervisión de ventas (`Panel Ventas`). |
| **Vendedor** | `vendedor@fitstore.cl` | `vendedor123` | Acceso exclusivo a **Panel Ventas** (`/ventas`): listado de órdenes de compra con detalle de envío y consulta de fichas técnicas de productos en modo solo lectura. Sin opciones de crear, editar o eliminar. |
| **Cliente** | *Registro en `/registro`* | *A elección* | Acceso únicamente a la tienda, carrito, checkout y vistas de compra. Los correos `@duocuc.cl` obtienen **20% de descuento automático**. |

---

## Funcionalidades Principales

- **Catálogo de 30 Productos Oficiales:** Distribuidos en *Ropa Deportiva* (10), *Suplementos* (10) y *Accesorios* (10), con precios reales en CLP y stock sincronizado con MySQL (20 unidades iniciales por artículo).
- **Autenticación y Redirección Segura:** Validación de usuarios registrados con JWT. Si un usuario intenta iniciar sesión con una cuenta no registrada, el sistema lo redirige automáticamente al formulario de registro (`/registro`).
- **Carrito de Compras con Desglose Tributario:** Cálculo en tiempo real de Subtotal Bruto, **Subtotal Neto (sin IVA)**, **IVA Legal Chile (19%)** y descuento institucional Duoc UC (20%).
- **Checkout con Validación y Control de Errores de Pago:** Formulario de datos de contacto y dirección de entrega, selección de método de pago y validación de tarjeta (número de 13–19 dígitos, expiración `MM/AA` vigente y CVV de 3–4 dígitos).
- **Vistas de Resultado Transaccional:**
  - **Compra Exitosa (`/compra-exitosa`):** Comprobante con N° de orden, dirección de despacho, desglose de artículos, neto, IVA y descuento automático de stock en MySQL.
  - **Compra Fallida (`/compra-fallida`):** Informa el rechazo bancario o error de transacción conservando el carrito intacto para reintentar el pago.
- **Supervisión Comercial en Tiempo Real (`/ventas`):** Historial de órdenes sincronizado entre el backend (`/api/ordenes`) y el almacenamiento local para consulta del vendedor y administrador.

---

## Requisitos Previos

- **Java JDK 17** o **JDK 21**
- **Node.js 18+** y **npm**
- **MySQL Server** (por ejemplo, mediante **XAMPP Control Panel** en el puerto `3306`)

---

## Instalación y Ejecución

### 1. Base de Datos (MySQL / XAMPP)
1. Abre **XAMPP Control Panel** e inicia el módulo **MySQL** (puerto `3306`).
2. La base de datos `fitstore_db` se crea automáticamente al arrancar el backend gracias a `createDatabaseIfNotExist=true` en `application.properties`, y `DataInitializer` carga los usuarios base y los 30 productos.

### 2. Ejecutar el Backend (Puerto `8080`)
```powershell
cd FitstoreChile-backend
.\mvnw.cmd spring-boot:run
```
> En Windows, asegúrate de tener definida la variable `JAVA_HOME` apuntando a tu instalación de JDK (ej. `C:\Program Files\Java\jdk-21`).

El servidor iniciará en **`http://localhost:8080`**.

### 3. Ejecutar el Frontend (Puerto `5173`)
En una nueva terminal:
```powershell
cd FitStoreChile-frontend
npm install
npm run dev
```
Abre tu navegador en **`http://localhost:5173`**.

---

## Documentación de APIs (REST + Swagger)

Con el backend encendido, puedes explorar y probar todos los endpoints desde **Swagger UI**:
- **`http://localhost:8080/swagger-ui.html`**

### Endpoints Principales

| Módulo | Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/login` | Público | Inicia sesión y devuelve JWT + datos de usuario. |
| **Auth** | `POST` | `/api/auth/registro` | Público | Registra un nuevo cliente en MySQL. |
| **Auth** | `POST` | `/api/auth/refresh` | Autenticado | Renueva el token JWT activo. |
| **Productos** | `GET` | `/api/productos` | Público | Lista todos los productos del catálogo. |
| **Productos** | `GET` | `/api/productos/{id}` | Público | Obtiene el detalle de un producto. |
| **Productos** | `POST` / `PUT` / `DELETE` | `/api/productos/**` | `ROLE_ADMIN` | Crea, modifica o elimina productos. |
| **Productos** | `PATCH` | `/api/productos/{id}/stock` | `ROLE_ADMIN` | Ajusta el stock de un producto. |
| **Órdenes** | `POST` | `/api/ordenes` | Autenticado | Registra una orden de compra y descuenta stock. |
| **Órdenes** | `GET` | `/api/ordenes` | `ROLE_ADMIN`, `ROLE_VENDEDOR` | Lista todas las órdenes registradas. |
| **Órdenes** | `GET` | `/api/ordenes/{id}` | `ROLE_ADMIN`, `ROLE_VENDEDOR` | Obtiene el detalle completo de una orden. |

---

## Pruebas Unitarias (Testing)

El frontend cuenta con pruebas automatizadas con **Karma + Jasmine + Chrome Headless** sobre los módulos críticos (`Carrito.test.jsx`, `Login.test.jsx`, `Registro.test.jsx`):

```powershell
cd FitStoreChile-frontend
npm test -- --single-run
```

Para generar el bundle de producción:
```powershell
npm run build
```

---

## Documentación Complementaria

Toda la documentación de respaldo del proyecto se encuentra en la carpeta [`Documentacion/`](./Documentacion):
- [`DOCUMENTO_ERS.md`](./Documentacion/DOCUMENTO_ERS.md) — Especificación de Requerimientos de Software y matriz de roles.
- [`MANUAL_DE_USUARIO.md`](./Documentacion/MANUAL_DE_USUARIO.md) — Guía de uso paso a paso para cada perfil.
- [`DOCUMENTO_COBERTURA_TESTING.md`](./Documentacion/DOCUMENTO_COBERTURA_TESTING.md) — Reporte de ejecución de pruebas unitarias.
- [`DOCUMENTO_APIS_INTEGRACION.md`](./Documentacion/DOCUMENTO_APIS_INTEGRACION.md) — Contratos JSON y detalles de integración Frontend-Backend.
