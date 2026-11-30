package com.fitstore.backend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrdenRequest {
    private String clienteNombre;
    private String clienteEmail;
    private String direccionEntrega;
    private String telefono;
    private String metodoPago;
    private Double subtotalNeto;
    private Double iva;
    private Double descuento;
    private Double totalFinal;
    private String estado;
    private List<DetalleItemRequest> items;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DetalleItemRequest {
        private Long productoId;
        private String nombreProducto;
        private Integer cantidad;
        private Double precioUnitario;
        private Double subtotal;
    }
}
