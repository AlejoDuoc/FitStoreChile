package com.fitstore.backend.service;

import com.fitstore.backend.dto.OrdenRequest;
import com.fitstore.backend.model.DetalleOrden;
import com.fitstore.backend.model.Orden;
import com.fitstore.backend.model.Producto;
import com.fitstore.backend.repository.OrdenRepository;
import com.fitstore.backend.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OrdenService {

    private final OrdenRepository ordenRepository;
    private final ProductoRepository productoRepository;

    public OrdenService(OrdenRepository ordenRepository, ProductoRepository productoRepository) {
        this.ordenRepository = ordenRepository;
        this.productoRepository = productoRepository;
    }

    public List<Orden> listarTodas() {
        return ordenRepository.findAllByOrderByFechaCreacionDesc();
    }

    public Optional<Orden> obtenerPorId(Long id) {
        return ordenRepository.findById(id);
    }

    @Transactional
    public Orden crearOrden(OrdenRequest request) {
        Orden orden = new Orden();
        orden.setClienteNombre(request.getClienteNombre());
        orden.setClienteEmail(request.getClienteEmail());
        orden.setDireccionEntrega(request.getDireccionEntrega());
        orden.setTelefono(request.getTelefono());
        orden.setMetodoPago(request.getMetodoPago() != null ? request.getMetodoPago() : "TARJETA_CREDITO");
        orden.setSubtotalNeto(request.getSubtotalNeto());
        orden.setIva(request.getIva());
        orden.setDescuento(request.getDescuento() != null ? request.getDescuento() : 0.0);
        orden.setTotalFinal(request.getTotalFinal());
        orden.setEstado(request.getEstado() != null ? request.getEstado() : "COMPLETADA");
        orden.setFechaCreacion(LocalDateTime.now());

        List<DetalleOrden> items = new ArrayList<>();
        if (request.getItems() != null) {
            for (OrdenRequest.DetalleItemRequest itemReq : request.getItems()) {
                DetalleOrden detalle = new DetalleOrden();
                detalle.setOrden(orden);
                detalle.setProductoId(itemReq.getProductoId());
                detalle.setNombreProducto(itemReq.getNombreProducto());
                detalle.setCantidad(itemReq.getCantidad());
                detalle.setPrecioUnitario(itemReq.getPrecioUnitario());
                detalle.setSubtotal(itemReq.getSubtotal());
                items.add(detalle);

                // Si la orden fue exitosa, descontar stock en BD
                if ("COMPLETADA".equalsIgnoreCase(orden.getEstado())) {
                    productoRepository.findById(itemReq.getProductoId()).ifPresent(prod -> {
                        int nuevoStock = Math.max(0, prod.getStock() - itemReq.getCantidad());
                        prod.setStock(nuevoStock);
                        productoRepository.save(prod);
                    });
                }
            }
        }
        orden.setItems(items);

        return ordenRepository.save(orden);
    }
}
