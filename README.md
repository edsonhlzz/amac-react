# AMAC - Plataforma de Empleo (Entrega 3)

Proyecto final para la materia OT2026-WEB. Aplicación web tipo SPA (Single Page Application) desarrollada con React, Vite y Supabase, desplegada en Vercel.

## Enlaces del Proyecto
- **Aplicación en producción (Vercel):** https://amac-react-guiles.vercel.app
- **Repositorio de GitHub:** https://github.com/edsonhlzz/amac-react

## Integrantes y Roles
- **Edson Hernández** - Desarrollo frontend, integración con Supabase, configuración de base de datos y despliegue en Vercel.
- **Iker Tavera** - Diseño de la base de datos en Supabase, creación de las políticas de seguridad (RLS) y pruebas de funcionalidad.
- **Josue Osorio 684419** - Desarrollo de componentes React, adaptación del diseño responsivo (CSS) y documentación del proyecto.
- **Ricardo Rodriguez 683144** - Pruebas de usuario, revisión de accesibilidad, corrección de errores y estructuración del README.

## Tecnologías Utilizadas
- React (con Vite)
- React Router DOM
- Supabase (PostgreSQL, Auth y Row Level Security)
- CSS nativo (basado en el diseño de la Entrega 2)
- Vercel (Hosting y despliegue continuo)

## Ejecución Local
Para correr el proyecto en un entorno local, siga estos pasos:
1. Clonar el repositorio: `git clone https://github.com/edsonhlzz/amac-react.git`
2. Instalar las dependencias: `npm install`
3. Crear un archivo `.env.local` en la raíz del proyecto con las credenciales de Supabase:
   VITE_SUPABASE_URL=tu_url_aqui
   VITE_SUPABASE_PUBLISHABLE_KEY=tu_llave_aqui
4. Iniciar el servidor de desarrollo: `npm run dev`

## Base de Datos
El esquema SQL completo se encuentra en el archivo `supabase/esquema.sql`. 
El proyecto cuenta con 3 tablas principales (`perfiles`, `vacantes`, `solicitudes`) con políticas de seguridad RLS (Row Level Security) activadas para restringir el acceso a los datos según el rol del usuario (candidato o empresa).

## Cuentas de Prueba
Para probar la plataforma en el entorno de producción, se pueden utilizar las siguientes cuentas:

- **Candidato Aprobado:**
  - Correo: `candidato.aprobado.amac@gmail.com`
  - Contraseña: `Amac2026!`

- **Candidato Pendiente (sin aprobación):**
  - Correo: `candidato.pendiente.amac@gmail.com`
  - Contraseña: `Amac2026!`

- **Empresa:**
  - Correo: `empresa2.amac@gmail.com`
  - Contraseña: `Amac2026!`

## Requerimientos Funcionales (RF) Implementados
| Código | Estado | Descripción |
|---|---|---|
| RF-001 | Completado | Listado de vacantes activas |
| RF-002 | Completado | Búsqueda y filtros de vacantes |
| RF-003 | Completado | Detalle de vacante |
| RF-004 | Completado | Postulación (restringida a candidatos aprobados) |
| RF-005 y RF-006 | Completado | Visualización y cancelación de solicitudes |
| RF-008 | Completado | Inicio de sesión |
| RF-009 | Completado | Cierre de sesión |
| RF-010 | Completado | Rutas protegidas por rol y políticas RLS |
| RF-011 a RF-013 | Completado | Registro de candidato |
| RF-015 | Completado | Registro de empresa |
| RF-019 | Completado | Publicar vacante |
| RF-020 y RF-021 | Completado | Administración de vacantes (pausar/reactivar/cerrar) |
| RF-022 y RF-024 | Completado | Recepción de solicitudes y cambio de estatus |
| RF-054 | Completado | Aprobación de candidatos (gestionada desde el Table Editor de Supabase) |
