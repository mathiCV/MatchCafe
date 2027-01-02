# ExpressoInYourHeart

Aplicación web (match café)full-stack para gestionar cafeterías de especialidad, publicar eventos culturales y permitir que consumidores descubran locales, se inscriban a eventos y publiquen reseñas. Proyecto académico desarrollado en la Universidad Peruana de Ciencias Aplicadas (UPC).

## Tecnologías

* **Backend:** Java 17, Spring Boot 3.5.6, Spring Data JPA, Spring Security 6 (JWT + BCrypt), ModelMapper, Springdoc OpenAPI / Swagger, JUnit 5 y Mockito.
* **Frontend:** Angular 20, TypeScript, Angular Material 20, Reactive Forms, HTTP Interceptors y Route Guards.
* **Base de datos e infraestructura:** PostgreSQL 16, Docker y Docker Compose.

## Estructura del Repositorio

```text
match-cafe-app/
├── backend/              # API REST en Spring Boot
├── frontend/             # Aplicación SPA en Angular + Angular Material
├── docker-compose.yaml   # Orquestación de PostgreSQL 16 + Backend
└── .env.example          # Plantilla de variables de entorno
```

## Funcionalidades Implementadas

* **Autenticación y roles:** registro diferenciado y acceso con JWT stateless (`ROLE_PROPIETARIOCAFETERIA` y `ROLE_CONSUMIDOR`), protección de rutas con guards y control de autorización en backend.
* **Módulo de propietario:** registro y visualización de cafeterías propias, publicación de eventos asociados a cada local y consultas filtradas por cafetería, estado, fecha, rango de fechas y reseñas de clientes.
* **Módulo de consumidor:** catálogo con búsqueda en tiempo real, gestión de cafeterías favoritas, inscripción a eventos activos y publicación/edición de reseñas.
* **Documentación API:** Swagger UI con soporte de autenticación Bearer JWT.

> **Alcance actual:** las vistas iniciales de emparejamiento social (*match*), mensajería en tiempo real y recuperación de contraseña quedaron fuera de esta versión para mantener únicamente flujos conectados de extremo a extremo contra PostgreSQL.

## Requisitos Previos

* Docker y Docker Compose (recomendado para backend + base de datos) o Java 17 + PostgreSQL 16 instalados en local.
* Node.js 20+ y npm.

## Cómo Ejecutar el Proyecto

### 1. Configurar variables de entorno y levantar Backend + PostgreSQL

```bash
cp .env.example .env
docker compose up --build -d
```

* API REST: `http://localhost:8080/api`
* Swagger UI: `http://localhost:8080/swagger-ui/index.html`

**Alternativa sin Docker:**
1. Crea la base de datos vacía `db_appcafe` en PostgreSQL local.
2. Verifica las variables `DB_URL`, `DB_USER`, `DB_PASSWORD` y `JWT_SECRET` (o usa los valores locales por defecto en `backend/src/main/resources/application.properties`).
3. Ejecuta:
```bash
cd backend
./mvnw spring-boot:run
```

### 2. Levantar el Frontend

```bash
cd frontend
npm install
npm start
```

Abre la aplicación en `http://localhost:4200`.

### 3. Ejecutar pruebas unitarias del Backend

```bash
cd backend
./mvnw test
```

## Credenciales de Prueba

Al iniciar el backend, `data.sql` carga automáticamente 10 cafeterías, eventos y usuarios de prueba:

| Rol | Usuario | Contraseña |
| --- | --- | --- |
| Propietario de cafetería | `propietariocafeteria1` | `1234` |
| Propietario de cafetería | `propietariocafeteria2` | `1234` |
| Consumidor | `consumidor1` | `1234` |
| Consumidor | `consumidor2` | `1234` |
