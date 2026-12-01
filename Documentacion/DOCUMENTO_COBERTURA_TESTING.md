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
| **Tiempo de Ejecución** | 0.065 segundos | **ALTO RENDIMIENTO** |

---

### 2. Casos de Prueba Verificados
1. **`Carrito.test.jsx`:** Cálculo de subtotal estándar (`$40.000 CLP`), aplicación de descuento institucional Duoc UC 20% (`$16.000 CLP`), y vista de carrito vacío.
2. **`Login.test.jsx`:** Renderizado correcto de formulario y botón de autenticación.
3. **`Registro.test.jsx`:** Verificación de campos obligatorios (Nombre, Correo, Edad, Contraseña, Confirmación) y botón de registro.
