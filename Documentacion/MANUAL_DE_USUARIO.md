# Manual de Usuario - Plataforma FitStore Chile
**Evaluación Parcial N° 3 - Fullstack II**  
**Duoc UC**  

---

## 1. Cuentas de Acceso y Perfiles

| Rol | Correo Electrónico | Contraseña | Capacidades |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin@fitstore.cl` | `admin123` | Acceso completo: Gestión de stock, CRUD de productos y Panel Ventas. |
| **Vendedor** | `vendedor@fitstore.cl` | `vendedor123` | **Panel Ventas** (`/ventas`): Historial de órdenes con detalle y fichas técnicas de productos (solo lectura). |
| **Cliente Duoc** | `carlos.h@duocuc.cl` | `alumno123` | Tienda, carrito con 20% de descuento automático e IVA 19%, checkout y comprobantes. |
| **Cliente Nuevo** | Regístrate en `/registro` | Tu clave | Si intentas iniciar sesión sin cuenta registrada, el sistema te redirigirá al formulario de registro. |

---

## 2. Flujo de Compra del Cliente

1. **Catálogo y Carrito:** Agrega artículos al carrito y revisa el desglose de **Subtotal Neto** e **IVA (19%)**.
2. **Checkout:** Ingresa tu nombre, correo, teléfono, dirección de entrega y método de pago.
3. **Compra Exitosa:** Con datos de pago válidos, el sistema confirma la orden, descuenta el stock y muestra el comprobante en `/compra-exitosa`.
4. **Compra Fallida / Control de Errores:** Si ingresas una tarjeta vencida, terminada en `0000` o con CVV `000` (o ocurre un error en la pasarela), el sistema redirige a `/compra-fallida` informando el motivo y permitiendo reintentar el pago sin perder el carrito.

---

## 3. Flujo del Vendedor (`/ventas`)

1. Inicia sesión con `vendedor@fitstore.cl` / `vendedor123`.
2. Ingresa a **Panel Ventas** en la barra superior.
3. Revisa las órdenes registradas (con botón **Ver Detalle**) y los productos en bodega (con botón **Ver Ficha**).
