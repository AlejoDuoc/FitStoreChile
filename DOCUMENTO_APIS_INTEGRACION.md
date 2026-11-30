# Documentación de APIs e Integración de Servicios
**Proyecto:** FitStore Chile  
**Asignatura:** DSY1104 - Desarrollo Fullstack II (Evaluación Parcial N° 3)  
**Servidor Base:** `http://localhost:8080`  
**Documentación Interactiva Swagger / OpenAPI:** `http://localhost:8080/swagger-ui/index.html`  

---

### 1. Protocolo de Autenticación y Seguridad (JWT)
Todas las solicitudes protegidas requieren la cabecera HTTP estándar:
```http
Authorization: Bearer <token_jwt>
```

---

### 2. Catálogo de Endpoints RESTful

#### 2.1 Módulo de Autenticación (`/api/auth`)

| Método | Endpoint | Acceso | Descripción | Body / Parámetros |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Público | Autentica un usuario y retorna el token JWT y rol. | `{ "email": "...", "password": "..." }` |
| `POST` | `/api/auth/registro` | Público | Registra un nuevo cliente evaluando el dominio institucional. | `{ "nombre": "...", "email": "...", "password": "...", "edad": 24 }` |
| `POST` | `/api/auth/refresh` | Autenticado | Renueva la validez temporal del token JWT activo. | Cabecera Bearer Token |

#### 2.2 Módulo de Catálogo e Inventario (`/api/productos`)

| Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/productos` | Público | Retorna los 30 productos oficiales registrados en la base de datos. |
| `GET` | `/api/productos/{id}` | Público | Obtiene la ficha técnica y stock de un producto específico. |
| `GET` | `/api/productos/categoria/{cat}` | Público | Filtra artículos por Ropa Deportiva, Suplementos o Accesorios. |
| `GET` | `/api/productos/buscar?nombre=...` | Público | Búsqueda por coincidencia de texto en el nombre. |
| `PATCH` | `/api/productos/{id}/stock?cantidad=X` | `ROLE_ADMIN` | Descuenta o ajusta stock físico de forma transaccional. |
| `POST` | `/api/productos` | `ROLE_ADMIN` | Da de alta un nuevo producto con su imagen y stock inicial. |
| `PUT` | `/api/productos/{id}` | `ROLE_ADMIN` | Actualiza atributos, precio o descripción del producto. |
| `DELETE`| `/api/productos/{id}` | `ROLE_ADMIN` | Elimina lógicamente o físicamente un artículo del inventario. |

#### 2.3 Módulo de Órdenes y Checkout (`/api/ordenes`)

| Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ordenes` | Autenticado | Registra una orden de compra, descuenta el stock y guarda los datos de despacho. |
| `GET` | `/api/ordenes` | `ROLE_ADMIN`, `ROLE_VENDEDOR` | Retorna el histórico de órdenes ordenadas cronológicamente. |
| `GET` | `/api/ordenes/{id}` | `ROLE_ADMIN`, `ROLE_VENDEDOR` | Retorna el detalle completo de una orden con sus líneas de producto. |

---

### 3. Ejemplo de Integración JSON (Payload de Orden en Checkout)

```json
{
  "clienteNombre": "Carlos Henríquez",
  "clienteEmail": "carlos.h@duocuc.cl",
  "telefono": "+56 9 8765 4321",
  "direccionEntrega": "Av. Providencia 1234, Providencia, Santiago",
  "metodoPago": "TARJETA_CREDITO",
  "subtotalNeto": 33605.0,
  "iva": 6385.0,
  "descuento": 8000.0,
  "totalFinal": 35990.0,
  "estado": "COMPLETADA",
  "items": [
    {
      "productoId": 511,
      "nombreProducto": "Proteína Whey Isolate 2kg",
      "cantidad": 1,
      "precioUnitario": 16990.0,
      "subtotal": 16990.0
    },
    {
      "productoId": 512,
      "nombreProducto": "Creatina Monohidratada 300g",
      "cantidad": 1,
      "precioUnitario": 16990.0,
      "subtotal": 16990.0
    }
  ]
}
```
