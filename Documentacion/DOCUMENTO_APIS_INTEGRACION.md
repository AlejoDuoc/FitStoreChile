# Documentación de APIs e Integración de Servicios
**Proyecto:** FitStore Chile  
**Servidor Base:** `http://localhost:8080`  
**Swagger UI:** `http://localhost:8080/swagger-ui/index.html`  

---

### 1. Autenticación (`/api/auth`)
- `POST /api/auth/login` (Público): Autentica usuario y retorna JWT + rol.
- `POST /api/auth/registro` (Público): Registra nuevo cliente y asigna descuento si es `@duocuc.cl`.
- `POST /api/auth/refresh` (Autenticado): Renueva el token JWT activo.

### 2. Productos (`/api/productos`)
- `GET /api/productos` (Público): Lista los 30 productos oficiales.
- `GET /api/productos/{id}` (Público): Ficha de producto por ID.
- `GET /api/productos/categoria/{cat}` (Público): Filtro por categoría.
- `GET /api/productos/buscar?nombre=...` (Público): Búsqueda por nombre.
- `POST / PUT / DELETE / PATCH /api/productos/**` (`ROLE_ADMIN`): Gestión de inventario y stock.

### 3. Órdenes (`/api/ordenes`)
- `POST /api/ordenes` (Autenticado): Registra orden de compra, detalle de ítems y descuenta stock en MySQL.
- `GET /api/ordenes` (`ROLE_ADMIN`, `ROLE_VENDEDOR`): Lista todas las órdenes ordenadas por fecha.
- `GET /api/ordenes/{id}` (`ROLE_ADMIN`, `ROLE_VENDEDOR`): Detalle completo de una orden.
