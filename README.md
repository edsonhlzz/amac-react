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

### Diagrama (Schema Visualizer de Supabase)

![Diagrama de la base de datos](docs/diagrama-bd.png)

### Diagrama de relaciones (versión editable)

```mermaid
erDiagram
    AUTH_USERS ||--|| PERFILES : "id (1 a 1)"
    PERFILES ||--o{ VACANTES : "empresa_id publica"
    PERFILES ||--o{ SOLICITUDES : "candidato_id envía"
    VACANTES ||--o{ SOLICITUDES : "vacante_id recibe"

    PERFILES {
        uuid id PK
        text rol "candidato | empresa | admin"
        text nombre
        text telefono
        int edad
        text colonia
        text experiencia
        text giro
        boolean aprobado
        timestamptz creado_en
    }
    VACANTES {
        bigint id PK
        uuid empresa_id FK
        text titulo
        numeric sueldo
        text ubicacion
        text horario
        text categoria
        text descripcion
        text requisitos
        text prestaciones
        text telefono_contacto
        text estado "activa | pausada | cerrada"
        timestamptz creada_en
    }
    SOLICITUDES {
        bigint id PK
        bigint vacante_id FK
        uuid candidato_id FK
        text estatus
        timestamptz creada_en
    }
```

### Explicación de las tablas

- **perfiles**: un registro por cada usuario de Supabase Auth. Guarda el rol, los datos personales y el campo `aprobado`, que AMAC cambia manualmente (RF-054). Un trigger (`crear_perfil`) lo crea automáticamente al registrarse.
- **vacantes**: pertenecen a una empresa (`empresa_id`). El `estado` controla si aparecen en el listado público.
- **solicitudes**: une a un candidato con una vacante. La restricción `unique (vacante_id, candidato_id)` impide postularse dos veces (RF-004).

### Políticas RLS

**perfiles**

| Política | Qué hace y por qué |
| --- | --- |
| Cada quien ve su perfil | Un usuario solo puede leer su propio registro (`id = auth.uid()`). |
| Todos ven los perfiles de empresas | Permite mostrar el nombre de la empresa en el listado de vacantes. |
| La empresa ve a quien aplicó a sus vacantes | Una empresa solo ve los datos de candidatos que se postularon a sus vacantes (RF-022). |
| Cada quien edita su perfil | Solo se puede actualizar el propio perfil. Además, `grant update` está limitado a nombre, teléfono, edad, colonia, experiencia y giro, así que nadie puede cambiarse el `rol` ni el campo `aprobado`. |

**vacantes**

| Política | Qué hace y por qué |
| --- | --- |
| Ver vacantes activas o las propias | El público solo ve vacantes `activa`. La empresa ve todas las suyas (pausadas y cerradas incluidas). |
| El candidato sigue viendo las vacantes a las que aplicó | Aunque la empresa pause la vacante, el candidato la conserva en "Mis solicitudes" (RF-021). |
| Solo empresas publican, a su nombre | El insert exige `empresa_id = auth.uid()` y rol `empresa`, así que un candidato no puede publicar ni hacerlo a nombre de otra empresa. |
| La empresa edita sus vacantes | Solo puede pausar, reactivar o cerrar las vacantes propias. |

**solicitudes**

| Política | Qué hace y por qué |
| --- | --- |
| Candidato ve las suyas; empresa ve las de sus vacantes | Cada rol solo accede a las solicitudes que le corresponden. |
| Solo candidatos aprobados se postulan | El insert exige que `candidato_aprobado()` sea verdadero, que el candidato sea quien está autenticado y que el estatus inicial sea `Enviada`. Si alguien hace el insert desde la consola sin estar aprobado, PostgreSQL lo rechaza. |
| Candidato cancela si no está resuelta | Solo puede pasar a `Cancelada` solicitudes en `Enviada` o `En revisión`. No puede cancelar las `Aceptada` ni `Rechazada` (RF-006). |
| Empresa cambia el estatus | Solo puede asignar `En revisión`, `Aceptada` o `Rechazada` en solicitudes de sus propias vacantes (RF-024). |

> **Nota de seguridad:** las rutas protegidas de React solo esconden pantallas. La seguridad real está en estas políticas, porque aunque alguien manipule el navegador, PostgreSQL no entrega ni modifica datos ajenos.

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
