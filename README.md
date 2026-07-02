# Sistema de Reservas - Backend API

API REST para una plataforma de reservas de servicios, desarrollada con Node.js, Express y Sequelize (MySQL). Proyecto para el curso de Desarrollo de Aplicaciones Web Avanzado - TECSUP.

## 🚀 Tecnologías

- **Node.js** + **Express** - Servidor y API REST
- **Sequelize** + **MySQL** - ORM y base de datos
- **JWT (jsonwebtoken)** - Autenticación
- **bcryptjs** - Encriptación de contraseñas
- **dotenv** - Variables de entorno
- **cors** - Manejo de peticiones cross-origin

## 📋 Módulo: Sistema de Reservas

Plataforma para gestionar reservas de servicios, con 3 roles de usuario:

- **Cliente**: se registra, consulta servicios disponibles, crea reservas y revisa su historial.
- **Operador**: gestiona el estado de las reservas asignadas.
- **Administrador**: gestiona usuarios, servicios y supervisa todas las reservas.

## 🗂️ Entidades

| Entidad | Descripción |
|---|---|
| Usuario | Cuenta con rol (cliente / operador / administrador) |
| Servicio | Servicio ofrecido (nombre, duración, precio) |
| Reserva | Reserva de un cliente para un servicio, con fecha, hora y estado |

## ⚙️ Instalación

```bash
git clone 
cd reservas-backend
npm install
```

Crea un archivo `.env` en la raíz basado en `.env.example`:
PORT=5000
DB_NAME=reservas_db
DB_USER=root
DB_PASSWORD=tu_password
DB_HOST=127.0.0.1
DB_PORT=3306
JWT_SECRET=tu_secreto_seguro
JWT_EXPIRES_IN=1d

Crea la base de datos en MySQL:

```sql
CREATE DATABASE reservas_db;
```

Ejecuta el servidor:

```bash
npm run dev
```

El servidor corre en `http://localhost:5000` y sincroniza automáticamente las tablas.

## 🔐 Autenticación

Todas las rutas protegidas requieren el header:
Authorization: Bearer <token>

El token se obtiene al hacer login en `/api/auth/login`.

## 📌 Endpoints principales

### Auth
| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/api/auth/registro` | Registrar nuevo cliente | Público |
| POST | `/api/auth/login` | Iniciar sesión | Público |

### Usuarios
| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/usuarios` | Listar usuarios | Administrador |
| GET | `/api/usuarios/:id` | Obtener usuario | Administrador |
| POST | `/api/usuarios` | Crear usuario con rol específico | Administrador |
| PUT | `/api/usuarios/:id` | Actualizar usuario | Administrador |
| DELETE | `/api/usuarios/:id` | Eliminar usuario | Administrador |

### Servicios
| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/servicios` | Listar servicios activos | Autenticado |
| GET | `/api/servicios/:id` | Obtener servicio | Autenticado |
| POST | `/api/servicios` | Crear servicio | Administrador |
| PUT | `/api/servicios/:id` | Actualizar servicio | Administrador |
| DELETE | `/api/servicios/:id` | Eliminar servicio | Administrador |

### Reservas
| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/api/reservas` | Crear reserva | Cliente |
| GET | `/api/reservas` | Listar reservas (propias o todas) | Autenticado |
| GET | `/api/reservas/historial` | Historial del cliente | Cliente |
| PUT | `/api/reservas/:id` | Actualizar estado/asignación | Operador/Administrador |
| PUT | `/api/reservas/:id/cancelar` | Cancelar reserva | Cliente (propia) / Operador / Administrador |

## 🌐 Despliegue

Backend desplegado en **Render**: `[URL_AQUI]`

## 👤 Credenciales de prueba

| Rol | Email | Password |
|---|---|---|
| Administrador | admin@reservas.com | admin123 |
| Operador | operador@reservas.com | operador123 |
| Cliente | cliente@test.com | 123456 |

## 📁 Estructura del proyecto
reservas-backend/
├── src/
│   ├── config/db.js
│   ├── models/
│   ├── middleware/
│   ├── controllers/
│   └── routes/
├── server.js
├── package.json
└── .env.example