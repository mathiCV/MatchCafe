package com.upc.appcafe.controllers;

import com.upc.appcafe.dtos.ConsumidorDTO;
import com.upc.appcafe.interfaces.IConsumidorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api")
public class ConsumidorController {
    @Autowired
    private IConsumidorService iConsumidorService;

    @PostMapping("/consumidor")
    public ResponseEntity<ConsumidorDTO> crear(@RequestBody ConsumidorDTO consumidorDTO) {
        consumidorDTO = iConsumidorService.crear(consumidorDTO);
        return ResponseEntity.ok(consumidorDTO);
    }


    @PutMapping("/consumidor")
    public ResponseEntity<ConsumidorDTO> actualizar(@RequestBody ConsumidorDTO consumidorDTO) {
        consumidorDTO = iConsumidorService.actualizar(consumidorDTO);
        return ResponseEntity.ok(consumidorDTO);
    }

    @DeleteMapping("/consumidor/{id}")
    public void eliminar(@PathVariable Long id) {
        iConsumidorService.eliminar(id);
    }

    @GetMapping("/consumidor/{id}")
    public ResponseEntity<ConsumidorDTO> encontrarPorId(@PathVariable Long id) {
        ConsumidorDTO consumidorDTO = iConsumidorService.encontrarPorId(id);
        return ResponseEntity.ok(consumidorDTO);
    }

    @GetMapping("/consumidores")
    public ResponseEntity<List<ConsumidorDTO>> listarTodos() {
        List<ConsumidorDTO> lista = iConsumidorService.listarTodos();
        return  ResponseEntity.ok(lista);
    }

    @GetMapping("/consumidor/propio/{id}")
    public ResponseEntity<Long> obtenerIdPropio(@PathVariable Long id) {
        Long consumidorId = iConsumidorService.obtenerIdPropio(id);
        return ResponseEntity.ok(consumidorId);
    }
}
