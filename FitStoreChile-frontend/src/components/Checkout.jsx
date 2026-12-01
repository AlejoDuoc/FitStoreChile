import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Table, Alert, Badge } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';

const Checkout = ({ cart, productos, usuario, onCompletarOrden }) => {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    nombre: usuario?.nombre || '',
    email: usuario?.email || '',
    telefono: '+56 9 8765 4321',
    direccion: 'Av. Providencia 1234, Depto 502',
    comuna: 'Providencia',
    ciudad: 'Santiago',
    metodoPago: 'TARJETA_CREDITO',
    numeroTarjeta: '4532 8910 2345 8821',
    expiracion: '12/28',
    cvv: '921'
  });

  const [procesando, setProcesando] = useState(false);
  const [errorStock, setErrorStock] = useState(null);
  const [errorPago, setErrorPago] = useState(null);

  // Agrupar items idénticos
  const agrupados = cart.reduce((acc, producto) => {
    const found = acc.find(item => item.id === producto.id);
    const prodActual = productos.find(p => p.id === producto.id) || producto;
    const stockActual = prodActual.stock !== undefined ? prodActual.stock : 99;

    if (found) {
      found.cantidad += 1;
    } else {
      acc.push({
        ...producto,
        stockDisponible: stockActual,
        cantidad: 1
      });
    }
    return acc;
  }, []);

  // Cálculos financieros con Impuestos (IVA 19% desglosado)
  const totalBruto = cart.reduce((suma, p) => suma + p.precio, 0);
  const descuento = usuario?.tieneDescuento ? Math.round(totalBruto * 0.20) : 0;
  const totalConDescuento = totalBruto - descuento;
  const subtotalNeto = Math.round(totalConDescuento / 1.19);
  const iva = totalConDescuento - subtotalNeto;
  const costoEnvio = totalConDescuento > 50000 ? 0 : 3990;
  const totalFinalPagar = totalConDescuento + costoEnvio;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorStock(null);
    setErrorPago(null);

    if (!formulario.nombre.trim() || !formulario.email.trim() || !formulario.direccion.trim() || !formulario.comuna.trim()) {
      setErrorPago('Completa todos los datos de contacto y dirección de entrega.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formulario.email.trim())) {
      setErrorPago('El correo electrónico ingresado no tiene un formato válido.');
      return;
    }

    const telDigitos = formulario.telefono.replace(/\D/g, '');
    if (telDigitos.length < 8) {
      setErrorPago('Ingresa un número de teléfono válido (al menos 8 dígitos).');
      return;
    }

    // Validación de tarjeta si el método es TARJETA_CREDITO
    let rechazoBancario = null;
    if (formulario.metodoPago === 'TARJETA_CREDITO') {
      const tarjetaLimpia = formulario.numeroTarjeta.replace(/[\s-]/g, '');
      if (!/^\d{13,19}$/.test(tarjetaLimpia)) {
        setErrorPago('El número de tarjeta debe contener entre 13 y 19 dígitos numéricos.');
        return;
      }

      const expMatch = formulario.expiracion.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
      if (!expMatch) {
        setErrorPago('La fecha de expiración debe tener el formato MM/AA (ej. 12/28).');
        return;
      }
      const expMes = parseInt(expMatch[1], 10);
      const expAnio = 2000 + parseInt(expMatch[2], 10);
      const ahora = new Date();
      if (expAnio < ahora.getFullYear() || (expAnio === ahora.getFullYear() && expMes < ahora.getMonth() + 1)) {
        rechazoBancario = 'La tarjeta ingresada se encuentra vencida.';
      }

      if (!/^\d{3,4}$/.test(formulario.cvv.trim())) {
        setErrorPago('El código de seguridad (CVV) debe tener 3 o 4 dígitos.');
        return;
      }

      if (!rechazoBancario && (tarjetaLimpia.endsWith('0000') || formulario.cvv.trim() === '000')) {
        rechazoBancario = 'Transacción rechazada por el emisor bancario (fondos insuficientes o tarjeta bloqueada).';
      }
    }

    // Validación de stock antes de procesar
    for (const item of agrupados) {
      const prodOriginal = productos.find(p => p.id === item.id);
      const stockReal = prodOriginal ? prodOriginal.stock : 0;
      if (item.cantidad > stockReal) {
        setErrorStock(`El artículo "${item.nombre}" supera el inventario disponible (${stockReal} uds).`);
        return;
      }
    }

    setProcesando(true);

    const datosOrden = {
      clienteNombre: formulario.nombre.trim(),
      clienteEmail: formulario.email.trim(),
      telefono: formulario.telefono.trim(),
      direccionEntrega: `${formulario.direccion.trim()}, ${formulario.comuna.trim()}, ${formulario.ciudad.trim()}`,
      metodoPago: formulario.metodoPago,
      subtotalNeto: subtotalNeto,
      iva: iva,
      descuento: descuento,
      totalFinal: totalFinalPagar,
      estado: rechazoBancario ? 'FALLIDA' : 'COMPLETADA',
      items: agrupados.map(item => ({
        productoId: item.id,
        nombreProducto: item.nombre,
        cantidad: item.cantidad,
        precioUnitario: item.precio,
        subtotal: item.precio * item.cantidad
      }))
    };

    try {
      if (rechazoBancario) {
        setTimeout(() => {
          setProcesando(false);
          navigate('/compra-fallida', {
            state: {
              motivo: rechazoBancario,
              ordenIntento: datosOrden
            }
          });
        }, 600);
        return;
      }

      const ordenGuardada = await onCompletarOrden(datosOrden);
      setProcesando(false);
      navigate('/compra-exitosa', {
        state: {
          orden: ordenGuardada || { ...datosOrden, id: Math.floor(1000 + Math.random() * 9000) }
        }
      });
    } catch (err) {
      setProcesando(false);
      navigate('/compra-fallida', {
        state: {
          motivo: err.message || 'No se pudo procesar el pago en este momento. Intenta nuevamente.',
          ordenIntento: datosOrden
        }
      });
    }
  };

  if (cart.length === 0) {
    return (
      <Container className="my-5 text-center">
        <Card className="bg-dark text-white p-5 border-secondary">
          <h3>No hay productos en el carrito para procesar</h3>
          <p className="text-muted">Agrega artículos desde nuestro catálogo para iniciar el checkout.</p>
          <div>
            <Link to="/catalogo" className="btn btn-warning fw-bold px-4">Ir al Catálogo</Link>
          </div>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <div className="mb-4">
        <span className="badge bg-warning text-dark text-uppercase fw-bold px-3 py-2 mb-2">Paso 2 de 2 - Pasarela de Pago</span>
        <h2 className="text-white fw-bold mb-1">Finalizar Compra y Datos de Entrega</h2>
        <p className="text-light-silver">Completa la dirección de despacho y selecciona el método de pago seguro.</p>
      </div>

      {errorStock && (
        <Alert variant="danger" className="mb-4">
          <strong>Aviso de Inventario: </strong> {errorStock}
        </Alert>
      )}

      {errorPago && (
        <Alert variant="danger" className="mb-4">
          <strong>Error en los datos de pago: </strong> {errorPago}
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <Row className="g-4">
          <Col lg={7}>
            <Card className="bg-dark text-white border-secondary p-4 rounded-4 mb-4">
              <h4 className="text-warning fs-5 fw-bold mb-3">1. Datos del Receptor y Despacho</h4>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small text-muted">Nombre Completo</Form.Label>
                    <Form.Control
                      type="text"
                      name="nombre"
                      value={formulario.nombre}
                      onChange={handleChange}
                      required
                      className="bg-black text-white border-secondary"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small text-muted">Correo Electrónico</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formulario.email}
                      onChange={handleChange}
                      required
                      className="bg-black text-white border-secondary"
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small text-muted">Dirección de Entrega (Calle, Número, Depto/Casa)</Form.Label>
                    <Form.Control
                      type="text"
                      name="direccion"
                      value={formulario.direccion}
                      onChange={handleChange}
                      required
                      placeholder="Ej: Av. Apoquindo 4500, Oficina 401"
                      className="bg-black text-white border-secondary"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small text-muted">Comuna</Form.Label>
                    <Form.Control
                      type="text"
                      name="comuna"
                      value={formulario.comuna}
                      onChange={handleChange}
                      required
                      className="bg-black text-white border-secondary"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small text-muted">Teléfono de Contacto</Form.Label>
                    <Form.Control
                      type="text"
                      name="telefono"
                      value={formulario.telefono}
                      onChange={handleChange}
                      required
                      className="bg-black text-white border-secondary"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card>

            <Card className="bg-dark text-white border-secondary p-4 rounded-4">
              <div className="mb-3">
                <h4 className="text-warning fs-5 fw-bold mb-0">2. Método de Pago</h4>
              </div>

              <Row className="g-3 mb-3">
                <Col sm={6}>
                  <Form.Check
                    type="radio"
                    id="pago-tarjeta"
                    name="metodoPago"
                    label="Tarjeta de Crédito / Débito (Webpay)"
                    value="TARJETA_CREDITO"
                    checked={formulario.metodoPago === 'TARJETA_CREDITO'}
                    onChange={handleChange}
                    className="p-3 border border-secondary rounded-3 bg-black"
                  />
                </Col>
                <Col sm={6}>
                  <Form.Check
                    type="radio"
                    id="pago-transferencia"
                    name="metodoPago"
                    label="Transferencia Bancaria Inmediata"
                    value="TRANSFERENCIA"
                    checked={formulario.metodoPago === 'TRANSFERENCIA'}
                    onChange={handleChange}
                    className="p-3 border border-secondary rounded-3 bg-black"
                  />
                </Col>
              </Row>

              {formulario.metodoPago === 'TARJETA_CREDITO' && (
                <div className="p-3 bg-black rounded-3 border border-secondary">
                  <Row className="g-3">
                    <Col md={12}>
                      <Form.Label className="small text-muted">Número de Tarjeta</Form.Label>
                      <Form.Control
                        type="text"
                        name="numeroTarjeta"
                        value={formulario.numeroTarjeta}
                        onChange={handleChange}
                        className="bg-dark text-white border-secondary"
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label className="small text-muted">Expiración (MM/AA)</Form.Label>
                      <Form.Control
                        type="text"
                        name="expiracion"
                        value={formulario.expiracion}
                        onChange={handleChange}
                        className="bg-dark text-white border-secondary"
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label className="small text-muted">CVV</Form.Label>
                      <Form.Control
                        type="password"
                        name="cvv"
                        value={formulario.cvv}
                        onChange={handleChange}
                        maxLength={4}
                        className="bg-dark text-white border-secondary"
                      />
                    </Col>
                  </Row>
                </div>
              )}
            </Card>
          </Col>

          <Col lg={5}>
            <Card className="bg-dark text-white border-secondary p-4 rounded-4 sticky-top" style={{ top: '90px' }}>
              <h4 className="text-white fs-5 fw-bold mb-3">Resumen de la Orden</h4>

              <div className="checkout-items-list mb-3" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                <Table hover size="sm" className="table-dark align-middle mb-0">
                  <tbody>
                    {agrupados.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="fw-semibold text-white small">{item.nombre}</div>
                          <small className="text-muted">{item.cantidad} x ${item.precio.toLocaleString('es-CL')}</small>
                        </td>
                        <td className="text-end fw-bold text-white small">
                          ${(item.precio * item.cantidad).toLocaleString('es-CL')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>

              {/* Detalle Impositivo Riguroso */}
              <div className="border-top border-secondary pt-3 mb-3 small">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal Neto (sin IVA):</span>
                  <span className="text-white fw-semibold">${subtotalNeto.toLocaleString('es-CL')}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">IVA (19% Legal Chile):</span>
                  <span className="text-white fw-semibold">${iva.toLocaleString('es-CL')}</span>
                </div>

                {descuento > 0 && (
                  <div className="d-flex justify-content-between mb-2 text-warning fw-bold">
                    <span>Descuento Duoc UC (20%):</span>
                    <span>-${descuento.toLocaleString('es-CL')}</span>
                  </div>
                )}

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Costo de Despacho:</span>
                  <span className={costoEnvio === 0 ? 'text-success fw-bold' : 'text-white'}>
                    {costoEnvio === 0 ? 'GRATIS (Compras > $50.000)' : `$${costoEnvio.toLocaleString('es-CL')}`}
                  </span>
                </div>
              </div>

              <div className="border-top border-secondary pt-3 mb-4">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-6 fw-bold text-white">Total a Pagar:</span>
                  <span className="fs-3 fw-bold text-warning">${totalFinalPagar.toLocaleString('es-CL')}</span>
                </div>
                <small className="text-muted d-block text-end">Pesos Chilenos (CLP)</small>
              </div>

              <Button
                type="submit"
                variant="warning"
                size="lg"
                className="w-100 fw-bold py-3 text-uppercase letter-spacing-1 text-dark"
                disabled={procesando}
              >
                {procesando ? 'Procesando Transacción...' : 'Confirmar y Pagar →'}
              </Button>

              <div className="text-center mt-3">
                <Link to="/carrito" className="small text-muted text-decoration-none">
                  ← Modificar carrito de compras
                </Link>
              </div>
            </Card>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default Checkout;
