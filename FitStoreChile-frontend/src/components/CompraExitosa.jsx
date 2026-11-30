import React from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { useLocation, Link, Navigate } from 'react-router-dom';

const CompraExitosa = () => {
  const location = useLocation();
  const orden = location.state?.orden;

  if (!orden) {
    return <Navigate to="/" replace />;
  }

  return (
    <Container className="my-5 py-4">
      <Row className="justify-content-center">
        <Col lg={8} md={10}>
          <Card className="bg-dark text-white border-success border-2 rounded-4 p-4 p-md-5 shadow-lg">
            <div className="text-center mb-4">
              <div className="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-circle mb-3" style={{ width: '80px', height: '80px', fontSize: '2.5rem' }}>
                ✓
              </div>
              <Badge bg="success" className="px-3 py-2 text-uppercase mb-2 fw-bold">Pago Aprobado y Transacción Exitosa</Badge>
              <h1 className="fw-bold text-white mb-2">¡Gracias por tu compra!</h1>
              <p className="text-light-silver fs-6">
                Tu pedido <strong>#{orden.id || 'ORD-9842'}</strong> ha sido confirmado y el stock oficial en bodega ha sido reservado.
              </p>
            </div>

            {/* Datos de Entrega y Envío */}
            <div className="p-3 bg-black rounded-3 border border-secondary mb-4">
              <Row className="g-3 small">
                <Col sm={6}>
                  <span className="text-muted d-block">Destinatario:</span>
                  <strong className="text-white fs-6">{orden.clienteNombre}</strong>
                </Col>
                <Col sm={6}>
                  <span className="text-muted d-block">Correo de Confirmación:</span>
                  <strong className="text-white fs-6">{orden.clienteEmail}</strong>
                </Col>
                <Col sm={6}>
                  <span className="text-muted d-block">Dirección de Entrega:</span>
                  <span className="text-white">{orden.direccionEntrega}</span>
                </Col>
                <Col sm={6}>
                  <span className="text-muted d-block">Método de Pago:</span>
                  <span className="text-white">{orden.metodoPago || 'Webpay Plus / Crédito'}</span>
                </Col>
              </Row>
            </div>

            {/* Detalle de Productos */}
            <h5 className="text-warning fw-bold mb-3">Detalle de Artículos Comprados</h5>
            <div className="table-responsive rounded border border-secondary mb-4">
              <Table hover size="sm" className="table-dark align-middle mb-0">
                <thead>
                  <tr className="text-muted small">
                    <th>Producto</th>
                    <th className="text-center">Cant.</th>
                    <th className="text-end">Precio</th>
                    <th className="text-end">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orden.items && orden.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="text-white fw-semibold">{item.nombreProducto}</td>
                      <td className="text-center">{item.cantidad}</td>
                      <td className="text-end">${item.precioUnitario?.toLocaleString('es-CL')}</td>
                      <td className="text-end text-warning fw-bold">${item.subtotal?.toLocaleString('es-CL')}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>

            {/* Desglose Económico e Impuestos */}
            <div className="p-3 bg-black rounded-3 border border-secondary mb-4 small">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal Neto:</span>
                <span className="text-white">${orden.subtotalNeto ? orden.subtotalNeto.toLocaleString('es-CL') : '0'}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">IVA (19% Legal):</span>
                <span className="text-white">${orden.iva ? orden.iva.toLocaleString('es-CL') : '0'}</span>
              </div>
              {orden.descuento > 0 && (
                <div className="d-flex justify-content-between mb-2 text-warning fw-bold">
                  <span>Descuento Aplicado (20% Duoc UC):</span>
                  <span>-${orden.descuento.toLocaleString('es-CL')}</span>
                </div>
              )}
              <div className="d-flex justify-content-between pt-2 border-top border-secondary fs-5 fw-bold">
                <span className="text-white">Total Pagado:</span>
                <span className="text-warning">${orden.totalFinal?.toLocaleString('es-CL')} CLP</span>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Link to="/catalogo" className="btn btn-warning px-4 py-2 fw-bold text-dark">
                Seguir Comprando
              </Link>
              <Link to="/" className="btn btn-outline-light px-4 py-2">
                Volver al Inicio
              </Link>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CompraExitosa;
