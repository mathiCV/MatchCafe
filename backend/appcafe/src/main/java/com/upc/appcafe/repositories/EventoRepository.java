package com.upc.appcafe.repositories;

import com.upc.appcafe.entities.Evento;
import org.springframework.data.jpa.repository.JpaRepository;


import java.time.LocalDate;
import java.util.List;

public interface EventoRepository extends JpaRepository<Evento, Long> {
    List<Evento> findByCafeteriaIdAndEstadoAndFechaInicio(Long cafeteriaId,String estado, LocalDate fechaInicio);
    List<Evento> findByCafeteriaIdAndFechaInicioBetween(Long cafeteriaId, LocalDate fechaInicio, LocalDate fechaFin);
    List<Evento> findByCafeteriaId(Long cafeteriaId);
    List<Evento> findByCafeteriaNombreContainingIgnoreCase(String nombreCafeteria);//no aplica
    List<Evento> findByCafeteriaIdAndCantidadParticipantesBetween(Long cafeteriaId, Long minParticipantes, Long maxParticipantes);

}
