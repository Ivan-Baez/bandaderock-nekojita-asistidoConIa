
# 🎸 Nekojita Web — Plataforma Oficial (Punk Rock)

Plataforma web oficial y portal de administración para **Nekojita**, banda independiente de punk rock originaria de Mendoza, Argentina.

El proyecto fue desarrollado utilizando la metodología **Specification-Driven Development (SDD)** con asistencia de inteligencia artificial, implementando una arquitectura moderna, escalable y desplegada sobre infraestructura cloud.

---
<img width="1024" height="668" alt="Captura de pantalla 2026-12-07 223048" src="https://github.com/user-attachments/assets/6bb76dea-6486-4fac-bc73-aad1d45c31cf" />
![Uploading Captura de pantalla 2026-12-07 223048.png…]()<img width="928" height="665" alt="Captura de pantalla 2026-12-07 222842" src="https://github.com/user-attachments/assets/4f6ed7f1-9a75-43c7-a82b-314985f7c7d0" />
<img width="1103" height="669" alt="Captura de pantalla 2026-12-07 222934" src="https://github.com/user-attachments/assets/7fb6e34f-235a-460f-a993-56d18f33034e" />

## 🚀 Características Principales

### 🌐 Sitio Web Público

- **Biografía & Estética Oficial:** Presentación de la identidad visual de la banda, historia y sencillos como *"El Pacto"*, *"Mascletà"* y *"Ya no creo"*.
- **Muro de Fans Interactivo:** Espacio donde los seguidores pueden dejar mensajes para la banda.
- **Próximos Eventos:** Visualización de recitales, fechas y presentaciones confirmadas.
- **Galería de Fotos:** Registro visual de eventos y presentaciones en vivo.

### 🔒 Panel de Administración

Acceso exclusivo para integrantes y administradores de la banda.

- **Autenticación Segura:** Protección mediante JWT (JSON Web Tokens).
- **Gestión de Eventos:** Alta, edición y eliminación de recitales.
- **Administración de Galerías:** Carga y organización de fotografías por evento.
- **Gestión del Muro de Fans:** Visualización y moderación de mensajes publicados.

---

## 🛠️ Arquitectura y Tecnologías

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend

- NestJS
- TypeScript
- JWT Authentication
- REST API

### Base de Datos

- PostgreSQL
- Prisma ORM

### Infraestructura Cloud

- AWS Amplify
- AWS Lambda
- Amazon API Gateway
- Amazon DynamoDB
- Amazon S3

### Metodología

- Specification-Driven Development (SDD)
- Desarrollo asistido por Inteligencia Artificial
- Git & GitHub

---

## 📂 Estructura del Proyecto

```text
nekojita-web/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── next.config.ts
│
├── backend/
│   ├── src/
│   ├── prisma/
│   └── nest-cli.json
│
├── docs/
│
└── README.md

## 💻 Instalación y Ejecución Local

### Prerrequisitos

* Node.js v18+
* npm / pnpm
* Instancia local o remota de PostgreSQL

1\. Clonar el repositorio
git clone [suspicious link removed]
cd nekojita-asistidoConIa

### 2\. Configurar y levantar el Backend
cd backend npm install
 # Crear archivo .env basado en env-backend-local.example
 npx prisma db push
 npx prisma db seed
 npm run start:dev

3\. Configurar y levantar el Frontend
cd ../frontend npm install # Crear archivo .env.local basado en env-frontend-local.example
npm run dev
