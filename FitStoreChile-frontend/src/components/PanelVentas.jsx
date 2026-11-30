import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Modal, Form } from 'react-bootstrap';
import { getOrdenesApi } from '../api.js';

const PanelVentas = ({ productos = [], usuario }) => {
  const [ordenes, setOrdenes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('TODOS');
  const [ordenSeleccionada, setOrdenSeleccionada] = useState(null);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  useEffect(() => {
    cargarOrdenes();
  }, []);

  const cargarOrdenes = async () => {
    try {
      setCargando(true);
      const data = await getOrdenesApi();
      setOrdenes(data);
    } catch (err) {
      // Fallback con órdenes de demostración si la API está offline o vacía
      setOrdenes([
        {
          id: 1001,
          clienteNombre: 'Carlos Henríquez',
          clienteEmail: 'carlos.h@duocuc.cl',
          direccionEntrega: 'Av. Providencia 1234, Providencia, Santiago',
          telefono: '+56 9 8765 4321',
          metodoPago: 'TARJETA_CREDITO',
          subtotalNeto: 33605,
          iva: 6385,
          descuento: 8000,
          totalFinal: 35990,
          estado: 'COMPLETADA',
          fechaCreacion: '2026-11-29T14:30:00',
          items: [
            { id: 1, productoId: 511, nombreProducto: 'Proteína Whey Isolate 2kg', cantidad: 1, precioUnitario: 16990, subtotal: 16990 },
            { id: 2, productoId: 512, nombreProducto: 'Creatina Monohidratada 300g', cantidad: 1, precioUnitario: 16990, subtotal: 16990 }
          ]
        },
        {
          id: 1002,
          clienteNombre: 'Valentina Soto',
          clienteEmail: 'v.soto@gmail.com',
          direccionEntrega: 'Calle Los Leones 450, Providencia, Santiago',
          telefono: '+56 9 9876 5432',
          metodoPago: 'TRANSFERENCIA',
          subtotalNeto: 17638,
          iva: 3352,
          descuento: 0,
          totalFinal: 24980,
          estado: 'COMPLETADA',
          fechaCreacion: '2026-11-28T11:15:00',
          items: [
            { id: 3, productoId: 502, nombreProducto: 'Calza Compresión Pro', cantidad: 1, precioUnitario: 20990, subtotal: 20990 }
          ]
        }
      ]);
    } finally {
      setCargando(false);
    }
  };

  const ordenesFiltradas = ordenes.filter(ord => {
    const matchTexto = ord.clienteNombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                       ord.clienteEmail.toLowerCase().includes(busqueda.toLowerCase()) ||
                       String(ord.id).includes(busqueda);
    const matchEstado = filtroEstado === 'TODOS' || ord.estado === filtroEstado;
    return matchTexto && matchEstado;
  });

  return (
    <Container className="my-5">
      {/* Cabecera de Identificación de Rol Vendedor */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <Badge bg="info" className="text-uppercase fw-bold px-3 py-2 text-dark">
              {usuario?.rol === 'vendedor' ? 'Perfil Vendedor Oficial' : 'Gestión de Ventas & Inventario'}
            </Badge>
            <span className="text-muted small">Vista de lectura y supervisión comercial</span>
          </div>
          <h2 className="text-white fw-bold mb-0">Supervisión de Órdenes y Catálogo</h2>
          <p className="text-light-silver small mb-0">
            Consulta en tiempo real la lista de pedidos, detalles de despacho y disponibilidad de inventario.
          </p>
        </div>
        <Button variant="outline-light" size="sm" onClick={cargarOrdenes}>
          ↻ Actualizar Lista
        </Button>
      </div>

      {/* SECCIÓN 1: LISTADO DE ÓRDENES Y VENTAS */}
      <Card className="bg-dark text-white border-secondary rounded-4 p-4 mb-5 shadow">
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
          <h4 className="text-warning fs-5 fw-bold mb-0">Órdenes de Compra ({ordenesFiltradas.length})</h4>
          <div className="d-flex gap-2 flex-wrap">
            <Form.Control
              type="text"
              size="sm"
              placeholder="Buscar por cliente o N° orden..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="bg-black text-white border-secondary"
              style={{ width: '240px' }}
            />
            <Form.Select
              size="sm"
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="bg-black text-white border-secondary"
              style={{ width: '150px' }}
            >
              <option value="TODOS">Todos los estados</option>
              <option value="COMPLETADA">Completadas</option>
              <option value="FALLIDA">Fallidas</option>
            </Form.Select>
          </div>
        </div>

        <div className="table-responsive rounded border border-secondary">
          <Table hover size="sm" className="table-dark align-middle mb-0">
            <thead>
              <tr className="text-muted small">
                <th>N° Orden</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Método</th>
                <th className="text-center">Estado</th>
                <th className="text-end">Total</th>
                <th className="text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              {ordenesFiltradas.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No se encontraron órdenes registradas con los criterios seleccionados.
                  </td>
                </tr>
              ) : (
                ordenesFiltradas.map((ord) => (
                  <tr key={ord.id}>
                    <td className="fw-bold text-white">#{ord.id}</td>
                    <td className="small text-light-silver">
                      {ord.fechaCreacion ? new Date(ord.fechaCreacion).toLocaleDateString('es-CL') : 'Reciente'}
                    </td>
                    <td>
                      <div className="fw-semibold text-white">{ord.clienteNombre}</div>
                      <small className="text-muted">{ord.clienteEmail}</small>
                    </td>
                    <td><Badge bg="secondary" className="small">{ord.metodoPago}</Badge></td>
                    <td className="text-center">
                      <Badge bg={ord.estado === 'COMPLETADA' ? 'success' : 'danger'}>
                        {ord.estado}
                      </Badge>
                    </td>
                    <td className="text-end text-warning fw-bold">
                      ${ord.totalFinal?.toLocaleString('es-CL')}
                    </td>
                    <td className="text-center">
                      <Button
                        variant="warning"
                        size="sm"
                        className="fw-bold text-dark px-3 py-1"
                        style={{ fontSize: '0.75rem' }}
                        onClick={() => setOrdenSeleccionada(ord)}
                      >
                        Ver Detalle
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Card>

      {/* SECCIÓN 2: LISTADO DE PRODUCTOS Y DETALLE (ACCESO VENDEDOR) */}
      <Card className="bg-dark text-white border-secondary rounded-4 p-4 shadow">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h4 className="text-warning fs-5 fw-bold mb-0">Inventario y Fichas de Productos</h4>
            <span className="small text-muted">Visualización técnica de especificaciones y stock físico</span>
          </div>
          <Badge bg="secondary">{productos.length} Productos Registrados</Badge>
        </div>

        <div className="table-responsive rounded border border-secondary">
          <Table hover size="sm" className="table-dark align-middle mb-0">
            <thead>
              <tr className="text-muted small">
                <th>Producto</th>
                <th>Categoría</th>
                <th className="text-center">Stock Actual</th>
                <th className="text-end">Precio Venta</th>
                <th className="text-center">Detalle Técnico</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod) => (
                <tr key={prod.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={prod.imagen}
                        alt={prod.nombre}
                        style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                        onError={(e) => { e.target.src = '/imagenes/polera-oversize-gym.jpg'; }}
                      />
                      <span className="fw-semibold text-white">{prod.nombre}</span>
                    </div>
                  </td>
                  <td><Badge bg="dark" className="border border-secondary">{prod.categoria}</Badge></td>
                  <td className="text-center">
                    <Badge bg={prod.stock === 0 ? 'danger' : prod.stock <= 3 ? 'warning' : 'success'} text={prod.stock <= 3 ? 'dark' : 'white'}>
                      {prod.stock} unidades
                    </Badge>
                  </td>
                  <td className="text-end fw-bold text-warning">${prod.precio?.toLocaleString('es-CL')}</td>
                  <td className="text-center">
                    <Button
                      variant="outline-light"
                      size="sm"
                      className="px-3 py-1"
                      style={{ fontSize: '0.75rem' }}
                      onClick={() => setProductoSeleccionado(prod)}
                    >
                      Ver Ficha
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Card>

      {/* MODAL 1: DETALLE DE LA ORDEN */}
      <Modal show={!!ordenSeleccionada} onHide={() => setOrdenSeleccionada(null)} centered size="lg">
        <Modal.Header closeButton className="bg-dark text-white border-secondary">
          <Modal.Title className="fs-5 fw-bold text-warning">
            Detalle de Pedido #{ordenSeleccionada?.id}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white">
          {ordenSeleccionada && (
            <div>
              <Row className="g-3 p-3 bg-black rounded border border-secondary mb-3 small">
                <Col sm={6}>
                  <span className="text-muted d-block">Cliente:</span>
                  <strong>{ordenSeleccionada.clienteNombre}</strong>
                </Col>
                <Col sm={6}>
                  <span className="text-muted d-block">Email:</span>
                  <strong>{ordenSeleccionada.clienteEmail}</strong>
                </Col>
                <Col sm={6}>
                  <span className="text-muted d-block">Dirección de Despacho:</span>
                  <span>{ordenSeleccionada.direccionEntrega}</span>
                </Col>
                <Col sm={6}>
                  <span className="text-muted d-block">Teléfono:</span>
                  <span>{ordenSeleccionada.telefono}</span>
                </Col>
              </Row>

              <h6 className="text-warning fw-bold mb-2">Artículos del Pedido:</h6>
              <Table hover size="sm" className="table-dark align-middle mb-3 border border-secondary">
                <thead>
                  <tr className="text-muted small">
                    <th>Producto</th>
                    <th className="text-center">Cantidad</th>
                    <th className="text-end">Precio Unit.</th>
                    <th className="text-end">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {ordenSeleccionada.items && ordenSeleccionada.items.map((it, i) => (
                    <tr key={i}>
                      <td>{it.nombreProducto}</td>
                      <td className="text-center">{it.cantidad}</td>
                      <td className="text-end">${it.precioUnitario?.toLocaleString('es-CL')}</td>
                      <td className="text-end text-warning fw-bold">${it.subtotal?.toLocaleString('es-CL')}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="p-3 bg-black rounded border border-secondary small">
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted">Subtotal Neto:</span>
                  <span>${ordenSeleccionada.subtotalNeto?.toLocaleString('es-CL')}</span>
                </div>
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted">IVA (19%):</span>
                  <span>${ordenSeleccionada.iva?.toLocaleString('es-CL')}</span>
                </div>
                {ordenSeleccionada.descuento > 0 && (
                  <div className="d-flex justify-content-between mb-1 text-warning fw-bold">
                    <span>Descuento Duoc UC (20%):</span>
                    <span>-${ordenSeleccionada.descuento?.toLocaleString('es-CL')}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between pt-2 border-top border-secondary fs-5 fw-bold">
                  <span>Total Pedido:</span>
                  <span className="text-warning">${ordenSeleccionada.totalFinal?.toLocaleString('es-CL')} CLP</span>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-dark border-secondary">
          <Button variant="secondary" onClick={() => setOrdenSeleccionada(null)}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* MODAL 2: DETALLE DEL PRODUCTO */}
      <Modal show={!!productoSeleccionado} onHide={() => setProductoSeleccionado(null)} centered>
        <Modal.Header closeButton className="bg-dark text-white border-secondary">
          <Modal.Title className="fs-5 fw-bold text-warning">
            Ficha Técnica de Producto
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white text-center">
          {productoSeleccionado && (
            <div>
              <img
                src={productoSeleccionado.imagen}
                alt={productoSeleccionado.nombre}
                className="img-fluid rounded border border-secondary mb-3"
                style={{ maxHeight: '200px', objectFit: 'contain' }}
                onError={(e) => { e.target.src = '/imagenes/polera-oversize-gym.jpg'; }}
              />
              <h4 className="text-white fw-bold">{productoSeleccionado.nombre}</h4>
              <Badge bg="warning" text="dark" className="text-uppercase mb-3 px-3 py-1 fw-bold">
                {productoSeleccionado.categoria}
              </Badge>
              <p className="text-light-silver small text-start p-3 bg-black rounded border border-secondary mb-3">
                {productoSeleccionado.descripcion}
              </p>
              <div className="d-flex justify-content-around p-2 bg-black rounded border border-secondary">
                <div>
                  <span className="text-muted d-block small">Precio Unitario</span>
                  <strong className="text-warning fs-5">${productoSeleccionado.precio?.toLocaleString('es-CL')}</strong>
                </div>
                <div>
                  <span className="text-muted d-block small">Stock Físico</span>
                  <strong className="text-white fs-5">{productoSeleccionado.stock} unidades</strong>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-dark border-secondary">
          <Button variant="secondary" onClick={() => setProductoSeleccionado(null)}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default PanelVentas;
