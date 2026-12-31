
INSERT INTO roles (name) VALUES ('ROLE_ADMIN');
INSERT INTO roles (name) VALUES ('ROLE_CONSUMIDOR');
INSERT INTO roles (name) VALUES ('ROLE_PROPIETARIOCAFETERIA');
INSERT INTO users(username, password) VALUES ('admin1','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO users(username, password) VALUES ('consumidor1','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO users(username, password) VALUES ('consumidor2','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO users(username, password) VALUES ('consumidor3','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO users(username, password) VALUES ('consumidor4','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO users(username, password) VALUES ('propietariocafeteria1','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO users(username, password) VALUES ('propietariocafeteria2','$2a$12$nnQ.0M1lRmxlqeYA8SR8culCDhsvf9eyI5bPdjkZGQFz1BdHeD8vK');
INSERT INTO user_roles (user_id, role_id) VALUES (1, 1);
INSERT INTO user_roles (user_id, role_id) VALUES (2, 2);
INSERT INTO user_roles (user_id, role_id) VALUES (3, 2);
INSERT INTO user_roles (user_id, role_id) VALUES (4, 2);
INSERT INTO user_roles (user_id, role_id) VALUES (5, 2);
INSERT INTO user_roles (user_id, role_id) VALUES (6, 3);
INSERT INTO user_roles (user_id, role_id) VALUES (7, 3);
-- PROPIETARIO CAFETERIA
INSERT INTO propietario_cafeteria (id, name, apellido, email, user_id)
VALUES
    (1, 'Laura', 'Fernández', 'laura.fernandez@mail.com',6),
    (2, 'Carlos', 'Gutiérrez', 'carlos.gutierrez@mail.com',7);
SELECT setval('propietario_cafeteria_id_seq', (SELECT MAX(id) FROM propietario_cafeteria));

-- CAFETERIA
INSERT INTO cafeteria (id, nombre, descripcion, direccion, telefono, horario_atencion, aforo, propietario_cafeteria_id)
VALUES
    (1, 'Café Aroma', 'Ambiente cálido con repostería artesanal.', 'Av. Primavera 123 - Lima', '987654321', 'Lun-Dom 8:00-21:00', 50, 1),
    (2, 'Café Mirador', 'Vista panorámica y café de altura.', 'Malecón 120', '900333444', 'Lun-Dom 7:00-21:00', 55, 1),
    (3, 'Café Intenso', 'Especialidad en espressos fuertes.', 'Calle Sol 77', '900444555', 'Mar-Dom 10:00-23:00', 40, 1),
    (4, 'Café Dulce Vida', 'Repostería artesanal y ambiente familiar.', 'Av. Sur 300', '900555666', 'Lun-Dom 9:00-20:00', 50, 1),
    (5, 'Café Tostado', 'Café de especialidad y charlas culturales.', 'Calle Lima 456 - Miraflores', '912345678', 'Mar-Dom 9:00-22:00', 70, 1),

    (6, 'Café Andino', 'Café de altura y panes artesanales.', 'Av. Los Andes 65', '900666777', 'Lun-Sab 8:00-21:00', 65, 2),
    (7, 'Café Urbano', 'Ambiente moderno con música en vivo.', 'Calle Norte 400', '900777888', 'Mie-Dom 10:00-00:00', 80, 2),
    (8, 'Café Cumbre', 'Café orgánico y sustentable.', 'Av. Bosque 12', '900888999', 'Lun-Dom 7:00-22:00', 70, 2),
    (9, 'Café Estación', 'Perfecto para estudiar y trabajar.', 'Jr. Estación 91', '900999000', 'Lun-Sab 9:00-21:00', 55, 2),
    (10, 'Café Nocturno', 'Eventos nocturnos y open mic.', 'Av. Central 33', '901000111', 'Jue-Dom 18:00-02:00', 90, 2);

SELECT setval('cafeteria_id_seq', (SELECT MAX(id) FROM cafeteria));

-- CONSUMIDOR
INSERT INTO consumidor (id, name, apellido, email, sexo, edad, user_id)
VALUES
    (1, 'Ana', 'Pérez', 'ana.perez@mail.com', 'Femenino', 26, 2),
    (2, 'Luis', 'Ramírez', 'luis.ramirez@mail.com', 'Masculino', 30,3),
    (3, 'Camila', 'Soto', 'camila.soto@mail.com', 'Femenino', 27,4),
    (4, 'Diego', 'López', 'diego.lopez@mail.com', 'Masculino', 29,5);

SELECT setval('consumidor_id_seq', (SELECT MAX(id) FROM consumidor));

-- PREFERENCIA CAFE
INSERT INTO preferencia_cafe (id, cafe, intensidad, nivel_azucar, con_leche, acompanamiento, descripcion_detalle, consumidor_id)
VALUES
    (1, 'Latte', 'Suave', 'Media', true, 'Galletas', 'Prefiere sabores dulces y reuniones sociales', 1),
    (2, 'Espresso', 'Fuerte', 'Baja', false, 'Sin acompañamiento', 'Disfruta del café intenso y las charlas tranquilas', 2);
SELECT setval('preferencia_cafe_id_seq', (SELECT MAX(id) FROM preferencia_cafe));
-- EVENTO
INSERT INTO evento (id, titulo, descripcion, estado, fecha_inicio, fecha_fin, cantidad_participantes, cafeteria_id)
VALUES
    (1, 'Tarde de Café Literario', 'Reunión para amantes de la lectura y el café.', 'FINALIZADO', '2025-11-01', '2025-11-05', 20, 1),
    (2, 'Cata de Café Peruano', 'Descubre variedades nacionales de café.', 'FINALIZADO', '2025-11-03', '2025-11-06', 35, 1),
    (3, 'Cata de Cafés Amazónicos', 'Degustación de variedades de la selva.', 'FINALIZADO', '2025-11-10', '2025-11-15', 25, 1),
    (4, 'Tarde Poética', 'Lectura de poemas locales.', 'ACTIVO', '2025-12-05', '2025-12-10', 15, 1),
    (5, 'Música en Vivo', 'Acústicos con artistas emergentes.', 'FINALIZADO', '2025-11-08', '2025-11-13', 40, 1),

    (6, 'Sesión de Networking', 'Encuentro de emprendedores.', 'FINALIZADO', '2025-11-07', '2025-11-12', 30, 2),


    (11, 'Taller de Chocolate', 'Aprende sobre cacao peruano.', 'ACTIVO', '2025-12-18', '2025-12-25', 18, 3),
    (12, 'Conversatorio de Café', 'Historia del espresso.', 'FINALIZADO', '2025-11-06', '2025-11-12', 22, 3),
    (13, 'Reto Espresso', 'Competencia amistosa.', 'ACTIVO', '2025-11-27', '2025-12-03', 16, 3),
    (14, 'Encuentro Cultural', 'Charla con invitados.', 'ACTIVO', '2025-12-20', '2025-12-28', 30, 3),
    (15, 'Clase de Repostería', 'Postres caseros fáciles.', 'ACTIVO', '2025-12-08', '2025-12-14', 14, 3),

    (16, 'Tarde Familiar', 'Actividades para todas las edades.', 'ACTIVO', '2025-11-29', '2025-12-05', 50, 4),
    (17, 'Karaoke Café', 'Competencia amistosa.', 'FINALIZADO', '2025-11-01', '2025-11-08', 40, 4),
    (18, 'Café y Montaña', 'Café temático sobre trekking.', 'FINALIZADO', '2025-11-02', '2025-11-11', 22, 4),


    (21, 'Noche Indie', 'Música en vivo.', 'ACTIVO', '2025-11-25', '2025-12-01', 80, 5),
    (22, 'Open Mic', 'Micrófono abierto.', 'FINALIZADO', '2025-11-07', '2025-11-13', 60, 5),
    (23, 'Taller Creativo', 'Pintura y café.', 'ACTIVO', '2025-12-14', '2025-12-22', 25, 5),


    (26, 'Ruta del Café', 'Exposición fotográfica.', 'FINALIZADO', '2025-11-01', '2025-11-06', 18, 6),
    (27, 'Estudio Libre', 'Ambiente de coworking.', 'FINALIZADO', '2025-11-05', '2025-11-12', 15, 6),
    (28, 'Taller de Escritura', 'Escritura creativa.', 'ACTIVO', '2025-12-15', '2025-12-23', 10, 6),

    (29, 'Charla Motivacional', 'Historias inspiradoras.', 'FINALIZADO', '2025-11-03', '2025-11-10', 50, 7),
    (30, 'Noche Bohemia', 'Música y poesía.', 'FINALIZADO', '2025-11-14', '2025-11-20', 65, 7),

    (31, 'Café Oscuro', 'Taller de espressos.', 'ACTIVO', '2025-12-10', '2025-12-18', 28, 8),
    (32, 'Taller de Arte', 'Acuarelas y café.', 'FINALIZADO', '2025-11-01', '2025-11-09', 20, 8),

    (33, 'Festival del Cappuccino', 'Competencia amistosa de cappuccinos creativos.', 'ACTIVO', '2025-12-03', '2025-12-12', 45, 9),
    (34, 'Charla de Emprendimiento', 'Conversatorio para nuevos emprendedores cafeteros.', 'ACTIVO', '2025-12-18', '2025-12-28', 20, 9),

    (35, 'Tarde de Ilustración', 'Sesión artística para ilustradores y aficionados.', 'FINALIZADO', '2025-11-10', '2025-11-17', 30, 10),
    (36, 'Café y Fotografía', 'Recorrido fotográfico con final en la cafetería.', 'FINALIZADO', '2025-11-28', '2025-12-02', 55, 10);

SELECT setval('evento_id_seq', (SELECT MAX(id) FROM evento));
-- ASISTENCIA EVENTO
INSERT INTO asistencia_evento (id, fecha_registro, consumidor_id, evento_id)
VALUES
    (1, '2025-10-10', 1, 1),
    (2, '2025-09-10', 2, 2);
SELECT setval('asistencia_evento_id_seq', (SELECT MAX(id) FROM asistencia_evento));
-- CAFETERIA FAVORITA
INSERT INTO cafeteria_favorita (id, favorita, comentario, consumidor_id, cafeteria_id)
VALUES
    (1, true, 'Excelente ambiente y atención.', 1, 1),
    (2, true, 'Me encanta su variedad de cafés.', 2, 2);
SELECT setval('cafeteria_favorita_id_seq', (SELECT MAX(id) FROM cafeteria_favorita));
-- CHAT
INSERT INTO chat (id, fecha_match, participante1_id, participante2_id)
VALUES
    (1, '2025-10-12', 1, 2),
    (2, '2025-10-15', 3, 4),
    (3, '2025-10-20', 1, 3),
    (4, '2025-10-22', 1, 4),
    (5, '2025-10-25', 2, 3),
    (6, '2025-10-28', 2, 4),
    (7, '2025-10-30', 3, 4);


SELECT setval('chat_id_seq', (SELECT MAX(id) FROM chat));
-- MENSAJE
INSERT INTO mensaje (id, text, fecha_enviado, chat_id, remitente_id)
VALUES
    (1, '¡Hola! ¿Vas al evento del Café Literario?', '2025-10-13', 1, 1),
    (2, 'Sí, nos vemos ahí', '2025-10-13', 1, 2),
    (3, 'No te olvides de traer tu gorrito color café', '2025-10-14', 1, 1),

    (4, '¿Qué tipo de café te gusta más?', '2025-10-14', 2, 2),
    (5, 'El espresso doble, sin duda 😄', '2025-10-15', 2, 3),
    (6, '¿y a tí?', '2025-10-15', 2, 2),

-- CHAT 3 (1,3)
    (7, '¡Hola Camila! ¿Probaste el nuevo Latte Vainilla?', '2025-10-21', 3, 1),
    (8, 'Sí, está buenazo 😄 ¿Tú ya?', '2025-10-21', 3, 3),
    (9, 'Obvio, es mi favorito.', '2025-10-21', 3, 1),
    (10, 'Tenemos que ir algún día.', '2025-10-21', 3, 3),
    (11, 'De una, cuando quieras.', '2025-10-21', 3, 1),

-- CHAT 4 (1,4)
    (12, 'Diego, vi un evento de repostería, te vacila?', '2025-10-23', 4, 1),
    (13, 'Sí, me apuntaría, suena increíble.', '2025-10-23', 4, 4),
    (14, 'Perfecto, te aviso cuando salga fecha.', '2025-10-23', 4, 1),
    (15, 'Genial, gracias Ana.', '2025-10-23', 4, 4),
    (16, 'Nos vemos pronto.', '2025-10-23', 4, 1),

-- CHAT 5 (2,3)
    (17, 'Camila, ¿tienes cafetería favorita?', '2025-10-26', 5, 2),
    (18, 'Sí, Café Aroma. ¿La conoces?', '2025-10-26', 5, 3),
    (19, 'Claro, es bravaza.', '2025-10-26', 5, 2),
    (20, 'Podemos ir un finde.', '2025-10-26', 5, 3),
    (21, 'Me apunto.', '2025-10-26', 5, 2),

-- CHAT 6 (2,4)
    (22, 'Diego, ¿qué café recomiendas?', '2025-10-29', 6, 2),
    (23, 'El espresso doble, siempre.', '2025-10-29', 6, 4),
    (24, 'Buena elección.', '2025-10-29', 6, 2),
    (25, 'Podemos ir a probar uno.', '2025-10-29', 6, 4),
    (26, 'Jalo.', '2025-10-29', 6, 2),

-- CHAT 7 (3,4)
    (27, 'Diego, ¿vas al evento de música?', '2025-10-31', 7, 3),
    (28, 'Sí, ¿tú?', '2025-10-31', 7, 4),
    (29, 'También. Deberíamos ir juntos.', '2025-10-31', 7, 3),
    (30, 'Me parece.', '2025-10-31', 7, 4),
    (31, 'Listo, coordinamos.', '2025-10-31', 7, 3);


SELECT setval('mensaje_id_seq', (SELECT MAX(id) FROM mensaje));