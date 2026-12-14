<div align="center">
  <img src="./public/favicon.svg" alt="SprintDeck Logo" width="72" />
  <h1>SprintDeck — Frontend</h1>
  <p><a href="#english">English</a> | <a href="#español">Español</a></p>
</div>

<p align="center">
  <img src="./docs/screenshots/sprintdeck_1.png" alt="SprintDeck - Login" width="49%" />
  <img src="./docs/screenshots/sprintdeck_2.png" alt="SprintDeck - My Projects" width="49%" />
</p>
<p align="center">
  <img src="./docs/screenshots/sprintdeck_3.png" alt="SprintDeck - Project Board" width="49%" />
  <img src="./docs/screenshots/sprintdeck_4.png" alt="SprintDeck - Task Details & Notes" width="49%" />
</p>

---

<a name="english"></a>

## English

Frontend web application for **SprintDeck**, a collaborative full-stack project, sprint, and task management platform built with the MERN stack (MongoDB, Express, React, and Node.js).

### What the project does

This repository contains the client-side React application. It lets teams register and confirm their accounts, manage projects and collaborators with role-based permissions, organize tasks on an interactive Drag & Drop Kanban board, track status change history, write collaborative notes, and update their user profile.

### Tech Stack

* **Library & Language:** React 19, TypeScript
* **Build Tool:** Vite
* **Styling & UI:** Tailwind CSS (`@tailwindcss/forms`), Headless UI, Heroicons
* **Routing:** React Router DOM (with lazy loading)
* **Server State & HTTP:** TanStack Query (+ DevTools), Axios (with JWT interceptors)
* **Forms & Validation:** React Hook Form, Zod, `@chakra-ui/pin-input`
* **Drag & Drop & Feedback:** `@dnd-kit/core`, React-Toastify

### Roadmap

- [x] Initial setup with Vite, React 19, TypeScript, and Tailwind CSS
- [x] Modular routing with lazy loading and dynamic page titles
- [x] Axios client with JWT request interceptor and Zod schema validation
- [x] Server state management and caching with TanStack Query
- [x] Authentication flows: register, 6-digit PIN confirmation, login, and password reset
- [x] Projects dashboard with Manager and Collaborator role badges
- [x] Interactive Kanban board with Drag & Drop (`@dnd-kit`) and optimistic updates
- [x] Task modals for creating, editing, viewing status history, and writing notes
- [x] Team management view to search, add, and remove collaborators
- [x] User profile and password update views
- [x] Password confirmation modal before deleting projects
- [x] Responsive design for desktop and mobile devices and custom 404 page

### Local Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_frontend.git
   cd sprintdeck_frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your environment variables using the template:
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and set `VITE_API_URL` (for example, `http://localhost:4000/api`).

4. Start the development server:
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:5173`.

5. Build the production bundle:
   ```bash
   npm run build
   ```

---

<a name="español"></a>

## Español

Aplicación web frontend para **SprintDeck**, una plataforma full-stack colaborativa para gestionar proyectos, sprints y tareas construida con el stack MERN (MongoDB, Express, React y Node.js).

### Qué hace el proyecto

Este repositorio contiene la aplicación cliente en React. Permite a los equipos registrarse y confirmar su cuenta, gestionar proyectos y colaboradores según su rol, organizar tareas en un tablero Kanban interactivo con Drag & Drop, consultar el historial de cambios de estado, escribir notas colaborativas y editar su perfil de usuario.

### Tech Stack

* **Librería y Lenguaje:** React 19, TypeScript
* **Empaquetador:** Vite
* **Estilos e Interfaz:** Tailwind CSS (`@tailwindcss/forms`), Headless UI, Heroicons
* **Enrutamiento:** React Router DOM (con lazy loading)
* **Estado del servidor y HTTP:** TanStack Query (+ DevTools), Axios (con interceptors JWT)
* **Formularios y Validación:** React Hook Form, Zod, `@chakra-ui/pin-input`
* **Drag & Drop y Notificaciones:** `@dnd-kit/core`, React-Toastify

### Roadmap

- [x] Configuración inicial con Vite, React 19, TypeScript y Tailwind CSS
- [x] Enrutamiento modular con lazy loading y títulos de página dinámicos
- [x] Cliente Axios con interceptor JWT y validación de esquemas con Zod
- [x] Gestión de estado del servidor y caché con TanStack Query
- [x] Flujos de autenticación: registro, confirmación con código de 6 dígitos, login y recuperación de contraseña
- [x] Panel de proyectos con distintivos de rol Manager y Colaborador
- [x] Tablero Kanban interactivo con Drag & Drop (`@dnd-kit`) y actualizaciones optimistas
- [x] Modales de tareas para crear, editar, ver historial de estados y añadir notas
- [x] Vista de gestión de equipo para buscar, añadir y eliminar colaboradores
- [x] Vistas para editar el perfil de usuario y cambiar la contraseña
- [x] Modal de confirmación con contraseña antes de eliminar proyectos
- [x] Diseño responsive para escritorio y móvil y página 404 personalizada

### Instalación local

1. Clona este repositorio:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_frontend.git
   cd sprintdeck_frontend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura tus variables de entorno a partir de la plantilla:
   ```bash
   cp .env.example .env.local
   ```
   Abre el archivo `.env.local` y define `VITE_API_URL` (por ejemplo, `http://localhost:4000/api`).

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación estará disponible localmente en `http://localhost:5173`.

5. Genera el build de producción:
   ```bash
   npm run build
   ```

---

## Author / Autor

* **The Puchades Project** - [thepuchadesproject.com](https://thepuchadesproject.com)
