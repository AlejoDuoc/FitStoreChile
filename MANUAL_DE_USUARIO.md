# Manual de Usuario - Plataforma FitStore Chile
**Evaluación Parcial N° 3 - Fullstack II**  
**Duoc UC**  

---

## 1. Cuentas de Acceso y Perfiles de Prueba

Para evaluar los distintos roles solicitados por la rúbrica docente, se han preconfigurado las siguientes cuentas en el sistema:

| Rol | Correo Electrónico | Contraseña | Capacidades y Vistas Permitidas |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin@fitstore.cl` | `admin123` | Acceso completo: Edición de stock, creación/eliminación de productos, panel de ventas y órdenes. |
| **Vendedor** | `vendedor@fitstore.cl` | `vendedor123` | **Panel Ventas** (`/ventas`): Consulta de órdenes de compra, detalle de clientes, montos y fichas técnicas de productos. Sin botones de edición. |
| **Cliente Duoc** | `carlos.h@duocuc.cl` | `alumno123` | Navegación de catálogo, carrito con 20% de descuento automático por correo institucional, checkout y vistas de compra. |
| **Cliente General** | Regístrate en `/registro` | Tu clave | Navegación, carrito con IVA 19%, checkout y pagos estándar. |

---

## 2. Flujo de Navegación del Cliente

### Paso 1: Exploración del Catálogo y Selección
1. Navega por el menú superior hacia **Catálogo** o **Categorías**.
2. Utiliza la barra de búsqueda o los selectores para encontrar indumentaria, suplementos o accesorios.
3. Elige la cantidad deseada y presiona **Agregar**.

### Paso 2: Carrito de Compras e Impuestos
1. Haz clic en **Carrito** en la esquina superior derecha.
2. Observarás la tabla con los artículos, cantidades y el control de inventario.
3. En la sección inferior se detalla el **Subtotal Neto** y el desglose del **IVA (19% Legal en Chile)**, además del descuento si corresponde.
4. Presiona **Proceder al Checkout & Pago →**.

### Paso 3: Formulario de Checkout y Dirección de Entrega
1. Completa tus datos de destinatario:
   - **Nombre Completo** y **Correo Electrónico**.
   - **Dirección de Entrega**, **Comuna** y **Teléfono**.
2. Selecciona tu método de pago preferido:
   - *Tarjeta de Crédito / Débito (Webpay)*.
   - *Transferencia Bancaria Inmediata*.

### Paso 4: Vistas de Resultado de Pago

#### Caso A: Compra Exitosa
- Con el switch de fallo desactivado, presiona **Confirmar y Pagar →**.
- El sistema te redirige a la vista **Compra Exitosa**, mostrando:
  - Número de orden confirmado.
  - Dirección de despacho registrada.
  - Tabla con el detalle de artículos comprados.
  - Desglose de Neto, IVA 19% y Total Pagado.
  - Actualización y descuento inmediato del stock en bodega.

#### Caso B: Compra Fallida (Demostración Rúbrica)
- En el formulario de Checkout, activa la casilla: **"Simular pago rechazado / fondos insuficientes"**.
- Presiona el botón rojo **Simular Pago Fallido →**.
- El sistema cargará la vista **Compra Fallida**, informando el motivo técnico del rechazo y ofreciendo un botón para reintentar el pago sin perder los productos de tu carrito.

---

## 3. Flujo del Vendedor y Auditoría Comercial

1. Inicia sesión con las credenciales del vendedor: `vendedor@fitstore.cl` / `vendedor123`.
2. En la barra de navegación se habilitará el acceso **Panel Ventas**.
3. En este panel, el vendedor puede:
   - Ver el listado histórico de órdenes generadas por los clientes.
   - Presionar **Ver Detalle** en cualquier orden para revisar el desglose de productos, datos de despacho y montos.
   - Revisar el listado de productos y presionar **Ver Ficha** para consultar stock y especificaciones técnicas.
   - Constatar que no existen botones de borrado ni alteración de catálogo en su interfaz.
