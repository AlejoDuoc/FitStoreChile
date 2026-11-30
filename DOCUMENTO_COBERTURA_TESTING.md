# Informe de Cobertura y Ejecución de Pruebas (Testing)
**Asignatura:** DSY1104 - Desarrollo Fullstack II (Evaluación Parcial N° 3)  
**Proyecto:** FitStore Chile  
**Herramientas:** Karma v6.4.4, Jasmine v5.1.0, Webpack 5, Chrome Headless  

---

### 1. Resumen Ejecutivo de la Suite de Pruebas

| Métrica | Resultado | Estado |
| :--- | :--- | :--- |
| **Total de Suites de Prueba** | 3 Suites (`Carrito.test.jsx`, `Login.test.jsx`, `Registro.test.jsx`) | **PASS** |
| **Total de Casos de Prueba Ejecutados** | 5 Casos | **PASS** |
| **Pruebas Exitosas** | 5 (100%) | **SUCCESS** |
| **Pruebas Fallidas / Errores** | 0 (0%) | **NONE** |
| **Navegador Automatizado** | Chrome Headless 158.0.0.0 (Windows 10) | **CONECTADO** |
| **Tiempo de Ejecución** | 0.053 segundos | **ALTO RENDIMIENTO** |

---

### 2. Detalle de Casos de Prueba Verificados

#### Suite 1: `Carrito.test.jsx` (Integración de Reglas de Negocio)
1. **Cálculo de Subtotal Estándar:**
   - *Escenario:* Cliente sin convenio agrega 2 unidades de Proteína Whey Isolate ($20.000 c/u).
   - *Resultado:* El sistema renderiza `$40.000 CLP` sin descuentos aplicados. **[SUCCESS]**
2. **Aplicación de Descuento Institucional Duoc UC:**
   - *Escenario:* Cliente autenticado con correo `@duocuc.cl` (`tieneDescuento: true`).
   - *Resultado:* La vista aplica el 20% de descuento formal (`$16.000 CLP`) y muestra la etiqueta `Descuento Especial (20%)`. **[SUCCESS]**
3. **Estado de Carrito Vacío:**
   - *Escenario:* Carrito inicializado con arreglo vacío `[]`.
   - *Resultado:* Se renderiza la tarjeta interactiva `"Tu carrito está vacío"` invitando a explorar el catálogo. **[SUCCESS]**

#### Suite 2: `Login.test.jsx` (Autenticación y Seguridad)
4. **Renderizado de Interfaz de Autenticación:**
   - *Escenario:* Montaje del formulario de inicio de sesión.
   - *Resultado:* Comprobación de existencia del botón de acción y campos protegidos. **[SUCCESS]**

#### Suite 3: `Registro.test.jsx` (Validación de Datos del Cliente)
5. **Comprobación de Campos Obligatorios:**
   - *Escenario:* Montaje del formulario de registro de nuevos clientes.
   - *Resultado:* Comprueba la presencia de campos para Nombre, Correo, Edad, Contraseña y Confirmación, además del botón `"Completar Registro"`. **[SUCCESS]**

---

### 3. Evidencia de Ejecución en Consola (Log de Karma)

```text
> fitstorechile@0.0.0 test
> karma start karma.conf.cjs --single-run

webpack 5.112.2 compiled successfully in 5670 ms
INFO [karma-server]: Karma v6.4.4 server started at http://localhost:9876/
INFO [launcher]: Launching browsers ChromeHeadless with concurrency unlimited
INFO [launcher]: Starting browser ChromeHeadless
INFO [Chrome Headless 158.0.0.0 (Windows 10)]: Connected on socket with id 34026720
Chrome Headless 158.0.0.0 (Windows 10): Executed 1 of 5 SUCCESS (0 secs / 0.033 secs)
Chrome Headless 158.0.0.0 (Windows 10): Executed 2 of 5 SUCCESS (0 secs / 0.038 secs)
Chrome Headless 158.0.0.0 (Windows 10): Executed 3 of 5 SUCCESS (0 secs / 0.040 secs)
Chrome Headless 158.0.0.0 (Windows 10): Executed 4 of 5 SUCCESS (0 secs / 0.046 secs)
Chrome Headless 158.0.0.0 (Windows 10): Executed 5 of 5 SUCCESS (0 secs / 0.052 secs)
TOTAL: 5 SUCCESS
```
