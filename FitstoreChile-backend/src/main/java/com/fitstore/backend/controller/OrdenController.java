package com.fitstore.backend.controller;

import com.fitstore.backend.dto.OrdenRequest;
import com.fitstore.backend.model.Orden;
import com.fitstore.backend.service.OrdenService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ordenes")
@Tag(name = "Órdenes", description = "Gestión de pedidos, checkout y auditoría de ventas")
public class OrdenController {

    private final OrdenService ordenService;

    public OrdenController(OrdenService ordenService) {
        this.ordenService = ordenService;
    }

    @GetMapping
    @Operation(summary = "Listar todas las órdenes (Administrador y Vendedor)", security = @SecurityRequirement(name = "BearerAuth"))
    public ResponseEntity<List<Orden>> listarOrdenes() {
        return ResponseEntity.ok(ordenService.listarTodas());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener detalle de una orden por ID", security = @SecurityRequirement(name = "BearerAuth"))
    public ResponseEntity<?> obtenerOrden(@PathVariable Long id) {
        return ordenService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Crear nueva orden (Checkout cliente)", security = @SecurityRequirement(name = "BearerAuth"))
    public ResponseEntity<Orden> crearOrden(@RequestBody OrdenRequest request) {
        Orden nuevaOrden = ordenService.crearOrden(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevaOrden);
    }
}
