# Apollonia Dental — Employee Management (CRUD)

This repository contains a minimal Node.js + Express + MongoDB backend and a small static frontend for managing employees and departments for Apollonia Dental Practice.

Quick start (Docker):

1. Make sure Docker and docker-compose are installed.
2. From the repository root run:

```bash
docker-compose up -d --build
```

Important endpoints

- GET /api/health — health check (reports Mongo connection)
- GET /api/departments — list departments
- POST /api/departments — create department ({ name })
- GET /api/departments/:id — get one
- PUT /api/departments/:id — update ({ name })
- DELETE /api/departments/:id — delete

- GET /api/employees — list employees
- POST /api/employees — create employee ({ firstName, lastName, department })
- GET /api/employees/:id — get one
- PUT /api/employees/:id — update ({ firstName, lastName, department })
- DELETE /api/employees/:id — delete

This will start MongoDB, build and start the backend on port 4000 and serve the frontend on port 3000. A one-time seed service will populate the database with the initial departments and employees.

API endpoints (JSON):

- GET /api/departments
- POST /api/departments { name }
- PUT /api/departments/:id
- DELETE /api/departments/:id

- GET /api/employees
- POST /api/employees { firstName, lastName, department }
- PUT /api/employees/:id
- DELETE /api/employees/:id

Frontend: [http://localhost:3000](http://localhost:3000)

Backend API: [http://localhost:4000](http://localhost:4000)
