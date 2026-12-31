package com.upc.appcafe.repositories;

import com.upc.appcafe.entities.Mensaje;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MensajeRepository extends JpaRepository<Mensaje, Long> {
    List<Mensaje> findByChatIdOrderByFechaEnviadoAsc(Long chatId);
}
