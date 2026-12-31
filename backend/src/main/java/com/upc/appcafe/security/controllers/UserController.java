package com.upc.appcafe.security.controllers;

import com.upc.appcafe.security.dtos.UserResponseDTO;
import com.upc.appcafe.security.entities.Role;
import com.upc.appcafe.security.entities.User;
import com.upc.appcafe.security.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true", exposedHeaders = "Authorization")
@RestController
@RequestMapping("/api")
public class UserController {
    @Autowired
    private UserService userService;
    @Autowired
    private PasswordEncoder bcrypt;

    @PostMapping("/user")
    public ResponseEntity<?> createUser(@RequestBody User user) {
        if (user.getUsername() == null || user.getUsername().isBlank()
                || user.getPassword() == null || user.getPassword().isBlank()) {
            return ResponseEntity.badRequest().body("Usuario y contraseña obligatorios.");
        }
        if (userService.existsByUsername(user.getUsername())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("El nombre de usuario ya existe. Por favor elige otro.");
        }
        user.setPassword(bcrypt.encode(user.getPassword()));
        User saved = userService.save(user);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new UserResponseDTO(saved.getId(), saved.getUsername()));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/rol")
    public ResponseEntity<Void> createRol(@RequestBody Role rol) {
        userService.grabar(rol);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/save/{user_id}/{rol_id}")
    public ResponseEntity<?> saveUseRol(@PathVariable("user_id") Long user_id,
                                        @PathVariable("rol_id") Long rol_id) {
        // Solo permite autorregistro como CONSUMIDOR con 2 o PROPIETARIOCAFETERIA para 3
        if (rol_id == null || (rol_id != 2L && rol_id != 3L)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("No está permitido asignar este rol en el registro público.");
        }
        return ResponseEntity.ok(userService.insertUserRol(user_id, rol_id));
    }
}
