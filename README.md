# Representaciones Scaleh

Ferretería "Representaciones Scaleh": catálogo público + registro de clientes + panel de administración.

## Stack

- **Backend**: Laravel 12 + Sanctum (API + autenticación por token Bearer) + MySQL 8.4 vía Laravel Sail (Docker).
- **Frontend**: React 19 + Vite + TypeScript + Tailwind CSS v4 + React Router 7.
- **Arquitectura**: API REST en `http://localhost:8080`; Vite dev en `http://localhost:5173` con proxy `/api` → `localhost:8080`.

## Requisitos

- Docker Desktop con Docker Compose.
- Node >= 18 y npm (para el frontend).
- En Windows, los puertos 80 y 3306 no deben estar ocupados por otros servicios (el proyecto usa 8080 y 3307).

## Arranque rápido

Desde la raíz del proyecto (`representaciones-scaleh`):

```bash
# 1. Levantar contenedores (Sail: API en 8080, MySQL en 3307)
docker compose up -d

# 2. Instalar dependencias de PHP (dentro del contenedor)
docker compose exec -T laravel.test composer install

# 3. Generar APP_KEY (si falta)
docker compose exec -T laravel.test php artisan key:generate

# 4. Migrar y sembrar datos de prueba
docker compose exec -T laravel.test php artisan migrate:fresh --seed

# 5. Enlace de almacenamiento (imágenes de productos)
docker compose exec -T laravel.test php artisan storage:link

# 6. Instalar dependencias del frontend y levantar Vite
cd frontend
npm install
npm run dev   # http://localhost:5173
```

## URLs

| Servicio | URL |
|---|---|
| API (backend) | `http://localhost:8080/api` |
| Frontend (Vite) | `http://localhost:5173` |
| MySQL (desde host) | `localhost:3307` |

## Credenciales de prueba

**Administrador (panel)**:
- Email: `admin@scaleh.local`
- Contraseña: `password`

El registro de clientes es público desde `/registrarse`.

## Rutas principales

Públicas:
- `GET /api/products` (busq. `search`, filtros `category`/`brand` por slug, paginación)
- `GET /api/products/{slug}`
- `GET /api/categories`, `GET /api/brands`
- `POST /api/customers` (registro de cliente)
- `POST /api/auth/login` (solo administradores, rate limit 5/min)
- `POST /api/auth/logout`, `GET /api/auth/me` (Bearer)

Administrador (`auth:sanctum` + rol `admin`):
- `POST/PUT/DELETE /api/products` (con subida de imagen)
- `POST/PUT/DELETE /api/categories`, `/api/brands`
- `GET /api/customers` (listado paginado)

## Pruebas

Backend (PHPUnit):

```bash
docker compose exec -T laravel.test php vendor/bin/phpunit
```

Resultado esperado: 17 pruebas, 34 aserciones, OK.

Frontend (build):

```bash
cd frontend
npm run build   # tsc -b && vite build
```

## Notas de implementación

- El frontend corre en el **host** (no en el contenedor Sail), por eso `compose.yaml` **no expone el puerto 5173**; Vite lo enlaza directamente en `localhost:5173`.
- Las imágenes de productos se guardan en `storage/app/public/products` y se sirven vía `storage:link` con `APP_URL=http://localhost:8080`.
- Las respuestas de los recursos de Laravel se envuelven en `{"data": ...}` (comportamiento por defecto de `JsonResource`); el cliente de Axios del frontend descarta ese envoltorio automáticamente para recursos simples y conserva `meta`/`links` en listados paginados.
- Los tests de PHPUnit usan la base de datos `testing` (configurada en `phpunit.xml`), que debe existir en MySQL.
