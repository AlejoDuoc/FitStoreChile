import React from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const CompraFallida = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const motivo = location.state?.motivo || 'No se pudo procesar la transacción debido a un rechazo de la entidad bancaria emisor o fondos insuficientes.';
  const ordenIntento = location.state?.ordenIntento;

  return (
    <Container className="my-5 py-4">
      <Row className="justify-content-center">
        <Col lg={7} md={9}>
          <Card className="bg-dark text-white border-danger border-2 rounded-4 p-4 p-md-5 shadow-lg text-center">
            <div className="d-inline-flex align-items-center justify-content-center bg-danger text-white rounded-circle mx-auto mb-3" style={{ width: '80px', height: '80px', fontSize: '2.5rem' }}>
              ✕
            </div>

            <h1 className="fw-bold text-white mb-2 fs-2">No se pudo realizar el pago</h1>
            <p className="text-light-silver fs-6 mb-4">
              La orden de compra no pudo ser completada y tu cuenta bancaria no ha recibido cargos.
            </p>

            <Alert variant="danger" className="text-start bg-black border-danger text-white p-3 mb-4">
              <strong className="text-danger d-block mb-1">Motivo del Rechazo:</strong>
              <span className="small">{motivo}</span>
            </Alert>

            <div className="p-3 bg-black rounded-3 border border-secondary mb-4 text-start small">
              <h6 className="text-warning fw-bold mb-2">Posibles causas:</h6>
              <ul className="mb-0 text-muted ps-3">
                <li>Fondos o cupo disponible insuficiente en tu tarjeta bancaria.</li>
                <li>Datos de tarjeta incorrectos (número, fecha de expiración o código de seguridad CVV).</li>
                <li>Bloqueo temporal de seguridad por parte de tu banco para compras por internet.</li>
                <li>Tiempo de espera agotado (timeout) en la conexión con la pasarela de pagos.</li>
              </ul>
            </div>

            {ordenIntento && (
              <div className="p-3 bg-black rounded-3 border border-secondary mb-4 text-start small">
                <span className="text-muted d-block">Monto del intento de compra:</span>
                <strong className="text-white fs-5">${ordenIntento.totalFinal?.toLocaleString('es-CL')} CLP</strong>
                <span className="text-muted d-block mt-1">Tu inventario sigue reservado temporalmente en tu carrito.</span>
              </div>
            )}

            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Button
                variant="warning"
                className="px-4 py-2 fw-bold text-dark"
                onClick={() => navigate('/checkout')}
              >
                Reintentar el Pago en Checkout
              </Button>
              <Link to="/carrito" className="btn btn-outline-light px-4 py-2">
                Modificar Carrito
              </Link>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CompraFallida;
