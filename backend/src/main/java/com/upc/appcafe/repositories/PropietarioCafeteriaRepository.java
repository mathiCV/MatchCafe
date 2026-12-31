package com.upc.appcafe.repositories;

import com.upc.appcafe.entities.PropietarioCafeteria;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PropietarioCafeteriaRepository extends JpaRepository<PropietarioCafeteria, Long> {
    @Query("SELECT p.id FROM PropietarioCafeteria p WHERE p.user.id = :userId")
    Long findIdByUserId(Long userId);

}
