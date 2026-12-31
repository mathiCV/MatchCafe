package com.upc.appcafe.controllers;

import com.upc.appcafe.dtos.ConsumidorDTO;
import com.upc.appcafe.dtos.EventoDTO;
import com.upc.appcafe.entities.Evento;
import com.upc.appcafe.interfaces.IEventoService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
@RestController
@RequestMapping("/api")
public class EventoController {
    @Autowired
    private IEventoService iEventoService;


    @PostMapping("/evento")
    public ResponseEntity<EventoDTO> crear(@RequestBody EventoDTO eventoDTO) {
        eventoDTO = iEventoService.crear(eventoDTO);
        return ResponseEntity.ok(eventoDTO);
    }

    @PutMapping("/evento")
    public ResponseEntity<EventoDTO> actualizar(@RequestBody EventoDTO eventoDTO) {
        eventoDTO = iEventoService.actualizar(eventoDTO);
        return ResponseEntity.ok(eventoDTO);
    }

    @DeleteMapping("/evento/{id}")
    public void eliminar(@PathVariable Long id) {
        iEventoService.eliminar(id);
    }

    @GetMapping("/evento/{id}")
    public ResponseEntity<EventoDTO> encontrarPorId(@PathVariable Long id) {
        EventoDTO eventoDTO = iEventoService.encontrarPorId(id);
        return ResponseEntity.ok(eventoDTO);
    }

    @GetMapping("/eventos")
    public ResponseEntity<List<EventoDTO>> listarTodos() {
        List<EventoDTO> lista = iEventoService.listarTodos();
        return  ResponseEntity.ok(lista);
    }

    @GetMapping("/eventos/{id}/{estado}/{fechaInicio}")
    public List<EventoDTO> findByCafeteriaIdAndEstadoAndFechaInicio(@PathVariable Long id ,@PathVariable String estado, @PathVariable LocalDate fechaInicio)
    {
        return iEventoService.findByCafeteriaIdAndEstadoAndFechaInicio(id,estado, fechaInicio);
    }

    @GetMapping("/eventos/rango/{id}/{fechaInicio}/{fechaFin}")
    public List<EventoDTO> findByCafeteriaIdAndFechaInicioBetween(@PathVariable Long id,@PathVariable LocalDate fechaInicio, @PathVariable LocalDate fechaFin)
    {
        return iEventoService.findByCafeteriaIdAndFechaInicioBetween(id,fechaInicio, fechaFin);
    }
    @GetMapping("/eventos/cafeteria/{id}")
    public List<EventoDTO> findByCafeteriaId(@PathVariable Long id)
    {
        return iEventoService.findByCafeteriaId(id);
    }


    @GetMapping("/eventos/cafeteria/nombre/{nombreCafeteria}")
    public List<EventoDTO> eventosPorNombreCafeteria(@PathVariable String nombreCafeteria) {
        return iEventoService.findByCafeteriaNombreContainingIgnoreCase(nombreCafeteria);
    }

    @GetMapping("/eventos/participantes/{id}/{min}/{max}")
    public List<EventoDTO> eventosPorRangoParticipantes(@PathVariable Long id, @PathVariable Long min, @PathVariable Long max) {
        return iEventoService.findByCafeteriaIdAndCantidadParticipantesBetween(id,min,max);
    }
}
