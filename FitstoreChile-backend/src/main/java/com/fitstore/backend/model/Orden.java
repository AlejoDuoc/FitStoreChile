package com.fitstore.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "ordenes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Orden {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String clienteNombre;

    @Column(nullable = false)
    private String clienteEmail;

    @Column(nullable = false)
    private String direccionEntrega;

    @Column(nullable = false)
    private String telefono;

    @Column(nullable = false)
    private String metodoPago;

    @Column(nullable = false)
    private Double subtotalNeto;

    @Column(nullable = false)
    private Double iva;

    @Column(nullable = false)
    private Double descuento;

    @Column(nullable = false)
    private Double totalFinal;

    @Column(nullable = false)
    private String estado = "COMPLETADA"; // COMPLETADA, FALLIDA

    @Column(nullable = false)
    private LocalDateTime fechaCreacion = LocalDateTime.now();

    @OneToMany(mappedBy = "orden", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DetalleOrden> items = new ArrayList<>();
}
