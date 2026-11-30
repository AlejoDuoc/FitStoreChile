import React, { useState } from 'react';
import { Container, Table, Button, Alert, Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Carrito = ({ cart, onRemove, onClear, onCheckout, usuario, productos = [] }) => {
  const [mensajeExito, setMensajeExito] = useState(null);
  const [errorStock, setErrorStock] = useState(null);

  const agrupados = cart.reduce((acc, producto, index) => {
    const found = acc.find(item => item.id === producto.id);
    const prodActual = productos.find(p => p.id === producto.id) || producto;
    const stockActual = prodActual.stock !== undefined ? prodActual.stock : 99;

    if (found) {
      found.cantidad += 1;
      found.indices.push(index);
    } else {
      acc.push({
        ...producto,
        stockDisponible: stockActual,
        cantidad: 1,
        indices: [index]
      });
    }
    return acc;
  }, []);

  const subtotal = cart.reduce((suma, producto) => suma + producto.precio, 0);
  const descuento = usuario?.tieneDescuento ? (subtotal * 0.20) : 0;
  const totalFinal = subtotal - descuento;

  const handlePago = () => {
    setErrorStock(null);

    for (const item of agrupados) {
      const prodOriginal = productos.find(p => p.id === item.id);
      const stockReal = prodOriginal ? prodOriginal.stock : 0;
      if (item.cantidad > stockReal) {
        setErrorStock(`Lo sentimos, "${item.nombre}" solo tiene ${stockReal} unidades en stock (tienes ${item.cantidad} en el carrito).`);
        return;
      }
    }

    if (onCheckout) {
      onCheckout(agrupados, totalFinal);
      setMensajeExito(`¡Compra por $${totalFinal.toLocaleString('es-CL')} confirmada con éxito! El stock ha sido descontado.`);
    } else {
      alert(`¡Pago de $${totalFinal.toLocaleString('es-CL')} realizado con éxito!`);
      onClear();
    }
  };

  return (
    <Container className="mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="section-title mb-1 text-white">Tu Carrito de Compras</h2>
          <p className="section-subtitle mb-0">Revisa tus productos y verifica la disponibilidad de stock</p>
        </div>
        <Link to="/catalogo" className="btn btn-outline-light btn-sm">
          ← Seguir Comprando
        </Link>
      </div>

      {mensajeExito && (
        <Alert variant="success" className="d-flex justify-content-between align-items-center">
          <div>
            <strong>Confirmación: </strong> {mensajeExito}
          </div>
          <Link to="/" className="btn btn-sm btn-dark">Volver al Inicio</Link>
        </Alert>
      )}

      {errorStock && (
        <Alert variant="danger">
          <strong>Aviso de Inventario: </strong> {errorStock}
        </Alert>
      )}

      {cart.length === 0 && !mensajeExito ? (
        <Card className="text-center py-5 border-0 bg-dark text-white p-4">
          <h4 className="fw-normal mb-2 text-white">Tu carrito está vacío</h4>
          <p className="text-muted" style={{ fontSize: '0.95rem' }}>
            Explora nuestro catálogo de ropa técnica, suplementos de alto rendimiento y accesorios.
          </p>
          <div className="mt-3">
            <Link to="/catalogo" className="btn btn-warning px-4 fw-bold">
              Explorar Productos
            </Link>
          </div>
        </Card>
      ) : !mensajeExito && (
        <>
          <div className="table-responsive rounded border border-secondary mb-4">
            <Table hover responsive className="cart-table bg-white align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th>Producto</th>
                  <th>Precio Unit.</th>
                  <th className="text-center">Stock Disp.</th>
                  <th className="text-center">Cantidad</th>
                  <th className="text-end">Subtotal</th>
                  <th className="text-center">Quitar</th>
                </tr>
              </thead>
              <tbody>
                {agrupados.map((item) => {
                  const prodDb = productos.find(p => p.id === item.id);
                  const stockActual = prodDb ? prodDb.stock : item.stockDisponible;
                  const sinSuficienteStock = item.cantidad > stockActual;

                  return (
                    <tr key={item.id} className={sinSuficienteStock ? 'table-warning' : ''}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={item.imagen}
                            alt={item.nombre}
                            style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }}
                            onError={(e) => { e.target.src = '/imagenes/polera-oversize-gym.jpg'; }}
                          />
                          <div>
                            <span className="fw-semibold d-block text-dark">{item.nombre}</span>
                            <small className="text-muted">{item.categoria}</small>
                          </div>
                        </div>
                      </td>
                      <td className="text-dark">${item.precio.toLocaleString('es-CL')}</td>
                      <td className="text-center">
                        <span className={`badge ${stockActual === 0 ? 'bg-danger' : stockActual <= 3 ? 'bg-warning text-dark' : 'bg-light text-dark border'}`}>
                          {stockActual} uds.
                        </span>
                      </td>
                      <td className="text-center">
                        <span className="badge bg-light text-dark border px-3 py-2 fw-bold">
                          {item.cantidad}
                        </span>
                      </td>
                      <td className="text-end text-dark" style={{ fontWeight: 600 }}>
                        ${(item.precio * item.cantidad).toLocaleString('es-CL')}
                      </td>
                      <td className="text-center">
                        <Button
                          variant="link"
                          size="sm"
                          style={{ color: 'var(--fs-danger)', textDecoration: 'none', fontSize: '0.85rem' }}
                          onClick={() => onRemove(item.indices[item.indices.length - 1])}
                          title="Eliminar una unidad"
                        >
                          Quitar
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>

          <div className="summary-box mt-4 p-4 border border-secondary bg-dark text-white rounded">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Subtotal de productos (Bruto):</span>
              <span className="fw-semibold">${subtotal.toLocaleString('es-CL')}</span>
            </div>

            {/* Desglose de Impuestos (19% IVA Legal Chile) */}
            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">Subtotal Neto (sin IVA):</span>
              <span className="text-light-silver">${Math.round((subtotal - descuento) / 1.19).toLocaleString('es-CL')}</span>
            </div>
            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">IVA Incluido (19%):</span>
              <span className="text-light-silver">${((subtotal - descuento) - Math.round((subtotal - descuento) / 1.19)).toLocaleString('es-CL')}</span>
            </div>
            
            {usuario?.tieneDescuento && (
              <div className="d-flex justify-content-between mb-2 text-warning">
                <span>Descuento Especial (20%):</span>
                <span>-${descuento.toLocaleString('es-CL')}</span>
              </div>
            )}
            
            <div className="pt-3 border-top border-secondary">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div>
                  <span className="text-uppercase small text-muted d-block">Monto Total</span>
                  <h3 className="mb-0 fw-bold text-white">${totalFinal.toLocaleString('es-CL')} CLP</h3>
                </div>
                <div className="d-flex gap-2">
                  <Button variant="outline-light" onClick={onClear}>
                    Vaciar Carrito
                  </Button>
                  <Link to="/checkout" className="btn btn-warning fw-bold px-4 text-dark">
                    Proceder al Checkout & Pago →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </Container>
  );
};

export default Carrito;
