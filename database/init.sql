DROP DATABASE IF EXISTS cv_db;
CREATE DATABASE cv_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cv_db;

CREATE TABLE persona (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    ciudad VARCHAR(100),
    foto VARCHAR(500),
    telefono VARCHAR(50),
    email VARCHAR(100),
    profesion VARCHAR(100),
    fecha_nacimiento VARCHAR(20),
    descripcion TEXT
);

CREATE TABLE formacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200),
    institucion VARCHAR(200),
    anio VARCHAR(10),
    persona_id INT,
    FOREIGN KEY (persona_id) REFERENCES persona(id)
);

INSERT INTO persona VALUES (1, 'Rene Alvaro', 'Chavez Ordonez', 'Oruro - Bolivia', 'https://i.imgur.com/JNsXKp3.jpeg', '62966288', 'renealvaroc@gmail.com', 'Desarrollador Full Stack', '12/05/2000', 'Estudiante y desarrollador enfocado en tecnologias web, bases de datos y despliegue de aplicaciones con Docker.');

INSERT INTO formacion VALUES (1, 'Bachiller Tecnico Humanistico', 'Colegio Nacional', '2019', 1);
INSERT INTO formacion VALUES (2, 'Ingenieria de Sistemas', 'Universidad Tecnica de Oruro', '2025', 1);
INSERT INTO formacion VALUES (3, 'Diplomado Full Stack', 'Universidad Simon y Patiño', '2026', 1);
INSERT INTO formacion VALUES (4, 'Curso de React', 'Udemy', '2025', 1);
INSERT INTO formacion VALUES (5, 'Curso de Docker', 'OpenWebinars', '2026', 1);