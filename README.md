# SprintDeck — Frontend Web Client

**Navigation / Navegación**
- **English:** [What the project does](#what-the-project-does) · [Tech Stack](#tech-stack) · [Roadmap](#roadmap) · [Local Installation](#local-installation)
- **Español:** [Qué hace el proyecto](#qué-hace-el-proyecto) · [Tecnologías](#tecnologías) · [Hoja de ruta](#hoja-de-ruta) · [Instalación local](#instalación-local)

---

## English

### What the project does

**SprintDeck** is a collaborative web app that helps teams organize projects, sprints, and daily tasks in a clear and simple way.

This repository contains the **frontend web client** built with React and TypeScript. It connects to the SprintDeck REST API to provide an interactive interface for managing projects, tasks, team members, and user accounts.

### Tech Stack

- **React 19** — Component-based user interface library
- **TypeScript** — Static typing for safer development
- **Vite** — Fast build tool and development server
- **Tailwind CSS** — Utility-first CSS framework for styling
- **React Router DOM** — Client-side routing, nested layouts, and lazy-loaded routes
- **TanStack Query (React Query + DevTools)** — Server state management, caching, and asynchronous mutations
- **@dnd-kit/core** — Accessible Drag & Drop toolkit for the Kanban board
- **React Hook Form** — Form state management and input validation
- **Zod** — Schema definition and TypeScript type inference
- **Axios** — HTTP client for communicating with the REST API
- **React-Toastify** — Toast notifications for user feedback
- **Headless UI**, **Heroicons** & **Chakra UI Pin Input** — Accessible UI components, SVG icons, and 6-digit verification input

### Roadmap

- [x] Initial project setup with React, TypeScript, Vite, and Tailwind CSS
- [x] Routing setup, `@` path alias, main application layout (`AppLayout`), logo, and responsive navigation menu (`NavMenu`)
- [x] Project dashboard header, project creation view (`CreateProjectView`), and validated `ProjectForm` with React Hook Form
- [x] Zod project schemas (`Project`, `ProjectFormData`), Axios client with environment variables, and `ProjectAPI.createProject`
- [x] Toast notifications with React-Toastify and programmatic redirect after creating a project
- [x] TanStack Query setup (`QueryClientProvider`), `useMutation` for project creation, and Axios error handling (`isAxiosError`)
- [x] Fetching and listing projects in `DashboardView` with `useQuery`, Zod response schema, and Headless UI action menu
- [x] React Query DevTools and full Project CRUD views (edit form, cache invalidation, and delete)
- [x] Project details view (`ProjectDetailsView`), URL-driven `AddTaskModal`, validated `TaskForm`, and Zod task schemas
- [x] Task creation mutation (`TaskAPI.createTask`) and responsive `TaskList` / `TaskCard` grouped by status columns
- [x] Task editing (`EditTaskData`, `EditTaskModal`) and task deletion (`deleteTask`) with React Query cache invalidation
- [x] URL-driven task details modal (`TaskModalDetails`), Zod `taskSchema` validation, and `formatDate` date helper
- [x] Task status updates from `TaskModalDetails` (`updateStatus`) and shared status translations (`@/locales/en`)
- [x] Authentication layout (`AuthLayout`), `AuthAPI`, Zod auth schemas, and views for login, registration, 6-digit account confirmation, and code resend
- [x] Password recovery request (`ForgotPasswordView`) and reset views (`NewPasswordView`, `NewPasswordToken`, `NewPasswordForm`)
- [x] Reset token validation (`validateToken`) and password update mutation (`updatePasswordWithToken`)
- [x] JWT session handling (`localStorage` + `useAuth` hook), Axios Bearer interceptor, and protected `AppLayout`
- [x] Authenticated user display in `NavMenu`, `userSchema` validation, logout flow, and post-login redirect
- [x] Team management view (`ProjectTeamView`), `TeamAPI`, and `AddMemberModal` to search and add collaborators
- [x] Listing and removing team members (`getProjectTeam`, `removeUserFromProject`) and role-based UI permissions (`isManager`, `canEdit`)
- [x] Task status change history timeline in `TaskModalDetails` and `updatedBy` Zod schema
- [x] Collaborative task notes (`NoteAPI`, `NotesPanel`, `AddNoteForm`, and `NoteDetail` with author-only delete)
- [x] User profile settings (`ProfileLayout`, `Tabs`, `ProfileView`, `ProfileForm`, `ChangePasswordView`, and `ProfileAPI`)
- [x] Password-confirmed project deletion modal (`DeleteProjectModal`, `checkPassword`, and chained mutations)
- [x] Interactive Drag & Drop board (`@dnd-kit`) with optimistic updates (`setQueryData`), `getFullProject` schemas, and route-based code splitting
- [x] Custom 404 Not Found page (`NotFound`) and catch-all route
- [x] Mobile and desktop responsive UI polish, touch-friendly DnD sensors, and dynamic page titles (`PageTitle`)

### Local Installation

1. Clone this repository and move into the project folder:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_frontend.git
   cd sprintdeck_frontend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Create your local environment file from the template:
   ```bash
   cp .env.example .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   By default, the web client runs at `http://localhost:5173`.

---

## Español

### Qué hace el proyecto

**SprintDeck** es una aplicación web colaborativa pensada para que los equipos organicen sus proyectos, sprints y tareas del día a día de forma clara y sencilla.

Este repositorio contiene el **cliente web (frontend)** desarrollado con React y TypeScript. Se conecta a la API REST de SprintDeck para ofrecer una interfaz interactiva desde la que gestionar proyectos, tareas, miembros del equipo y cuentas de usuario.

### Tecnologías

- **React 19** — Librería de interfaz de usuario basada en componentes
- **TypeScript** — Tipado estático durante el desarrollo
- **Vite** — Empaquetador y servidor de desarrollo rápido
- **Tailwind CSS** — Framework CSS de utilidades para el diseño
- **React Router DOM** — Enrutamiento en el cliente, layouts anidados y carga diferida de rutas
- **TanStack Query (React Query + DevTools)** — Gestión del estado del servidor, caché y mutaciones asíncronas
- **@dnd-kit/core** — Librería de Drag & Drop accesible para el tablero Kanban
- **React Hook Form** — Gestión y validación de formularios
- **Zod** — Definición de esquemas e inferencia de tipos TypeScript
- **Axios** — Cliente HTTP para las peticiones a la API REST
- **React-Toastify** — Notificaciones emergentes para feedback al usuario
- **Headless UI**, **Heroicons** y **Chakra UI Pin Input** — Componentes accesibles, iconos SVG y campo de verificación de 6 dígitos

### Hoja de ruta

- [x] Configuración inicial del proyecto con React, TypeScript, Vite y Tailwind CSS
- [x] Configuración de rutas, alias `@`, diseño principal (`AppLayout`), logotipo y menú de navegación responsive (`NavMenu`)
- [x] Cabecera del panel de proyectos, vista de creación (`CreateProjectView`) y formulario validado (`ProjectForm`) con React Hook Form
- [x] Esquemas de proyecto con Zod (`Project`, `ProjectFormData`), cliente Axios con variables de entorno y `ProjectAPI.createProject`
- [x] Notificaciones toast con React-Toastify y redirección al crear un proyecto
- [x] Configuración de TanStack Query (`QueryClientProvider`), `useMutation` para crear proyectos y manejo de errores con `isAxiosError`
- [x] Obtención y listado de proyectos en `DashboardView` con `useQuery`, esquema de respuesta con Zod y menú de acciones con Headless UI
- [x] React Query DevTools y vistas para el CRUD completo de proyectos (edición, invalidación de caché y eliminación)
- [x] Vista de detalle de proyecto (`ProjectDetailsView`), modal controlado por URL (`AddTaskModal`), formulario validado (`TaskForm`) y esquemas de tarea con Zod
- [x] Mutación para crear tareas (`TaskAPI.createTask`) y componentes responsive `TaskList` / `TaskCard` agrupados por columnas de estado
- [x] Edición de tareas (`EditTaskData`, `EditTaskModal`) y eliminación (`deleteTask`) con invalidación de caché en React Query
- [x] Modal de detalle de tarea controlado por URL (`TaskModalDetails`), validación con `taskSchema` y formateador de fechas (`formatDate`)
- [x] Actualización del estado de la tarea desde `TaskModalDetails` (`updateStatus`) y traducciones compartidas (`@/locales/en`)
- [x] Layout de autenticación (`AuthLayout`), `AuthAPI`, esquemas de auth con Zod y vistas de login, registro, confirmación por código de 6 dígitos y reenvío de código
- [x] Vista de solicitud de recuperación (`ForgotPasswordView`) y vistas de nueva contraseña (`NewPasswordView`, `NewPasswordToken`, `NewPasswordForm`)
- [x] Validación del token de recuperación (`validateToken`) y mutación para actualizar contraseña (`updatePasswordWithToken`)
- [x] Gestión de sesión con JWT (`localStorage` + hook `useAuth`), interceptor Bearer en Axios y protección de `AppLayout`
- [x] Usuario autenticado en `NavMenu`, validación con `userSchema`, cierre de sesión y redirección tras el login
- [x] Vista de gestión de equipo (`ProjectTeamView`), `TeamAPI` y `AddMemberModal` para buscar y añadir colaboradores
- [x] Listado y eliminación de miembros del equipo (`getProjectTeam`, `removeUserFromProject`) y permisos por rol en interfaz (`isManager`, `canEdit`)
- [x] Línea temporal del historial de cambios de estado en `TaskModalDetails` y esquema `updatedBy` en Zod
- [x] Notas colaborativas en tareas (`NoteAPI`, `NotesPanel`, `AddNoteForm` y `NoteDetail` con borrado solo para el autor)
- [x] Ajustes de perfil de usuario (`ProfileLayout`, `Tabs`, `ProfileView`, `ProfileForm`, `ChangePasswordView` y `ProfileAPI`)
- [x] Modal de confirmación con contraseña para eliminar proyectos (`DeleteProjectModal`, `checkPassword` y mutaciones encadenadas)
- [x] Tablero interactivo Drag & Drop (`@dnd-kit`) con actualizaciones optimistas (`setQueryData`), esquemas `getFullProject` y code splitting por rutas
- [x] Página 404 personalizada (`NotFound`) y ruta comodín (`*`)
- [x] Mejoras responsive para móvil y escritorio, sensores táctiles en DnD y títulos de página dinámicos (`PageTitle`)

### Instalación local

1. Clona este repositorio y entra en la carpeta del proyecto:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_frontend.git
   cd sprintdeck_frontend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea tu archivo local de variables de entorno a partir de la plantilla:
   ```bash
   cp .env.example .env.local
   ```

4. Inicia el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
   Por defecto, el cliente web estará disponible en `http://localhost:5173`.

---

Developed by [The Puchades Project](https://thepuchadesproject.com) · MIT License
