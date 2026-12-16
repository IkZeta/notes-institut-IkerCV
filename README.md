# Notes de l'institut

Miniproyecto de la UD 3 de Desarrollo Web en Entorno Cliente. Aplicación web para consultar y modificar las notas de un instituto según el rol del usuario.

## Funcionalidades

- Inicio de sesión con correo y contraseña.
- Redirección a la vista de alumno o profesor.
- Consulta de notas y comentarios del alumno.
- Consulta y modificación de evaluaciones por parte del profesor.
- Guardado de los cambios en PostgreSQL.
- Cierre de sesión y redirección al login.
- Mensajes de error cuando falla la autenticación o una petición.

## Tecnologías

- Frontend con HTML, CSS y JavaScript.
- Backend proporcionado en el ejercicio, con Node.js y Express.
- PostgreSQL ejecutado mediante Docker Compose.
- Autenticación con JWT.
- Live Server para servir el frontend.

## Estructura

```text
miniprojecte/
├── backend-express/
│   ├── app.js
│   ├── package.json
│   ├── compose.yaml
│   ├── .env.example
│   ├── db/init/01-init.sql
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── views/
└── frontend/
    ├── login.html
    ├── login.js
    ├── notes.html
    ├── notes.js
    ├── avaluacio.html
    ├── avaluacio.js
    └── styles.css
```

## Requisitos

- Node.js 20 o superior y npm.
- Docker Desktop iniciado, con Docker Compose disponible.
- VS Code con la extensión Live Server.
- Puertos locales 3000, 5432 y 5500 disponibles.

## Primera puesta en marcha

### 1. Abrir el proyecto

Descargar o clonar el repositorio y abrir la carpeta completa en VS Code. Las carpetas `backend-express` y `frontend` deben estar al mismo nivel.

### 2. Configurar el backend

Desde la terminal de PowerShell, entrar en el backend:

```powershell
cd backend-express
```

Si todavía no existe `.env`, copiar el ejemplo:

```powershell
Copy-Item .env.example .env
```

Comprobar estos valores en `.env`:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=1234
POSTGRES_DB=escola
DATABASE_URL=postgresql://postgres:1234@localhost:5432/escola
FRONTEND_URL=http://localhost:5500/frontend
JWT_SECRET=canvia-aquest-secret-en-entorns-reals
JWT_EXPIRES_IN=2h
JWT_COOKIE_MAX_AGE=7200000
```

Los valores anteriores corresponden al entorno local de prácticas. El archivo `.env` se excluye del repositorio Git.

### 3. Instalar dependencias

```powershell
npm install
```

### 4. Iniciar PostgreSQL

Con Docker Desktop abierto, ejecutar desde `backend-express`:

```powershell
docker compose up -d db
docker compose ps
```

El contenedor se llama `backend_postgres`. Esperar a que aparezca como `healthy`.

La primera vez, sobre un volumen nuevo, se ejecuta `db/init/01-init.sql`. Este script crea las tablas y los datos de prueba. Los datos se conservan en el volumen `postgres_data`.

### 5. Iniciar el backend

```powershell
npm start
```

Mantener esta terminal abierta. El backend escucha en:

```text
http://localhost:3000
```

Para comprobar la conexión con la base de datos, abrir:

```text
http://localhost:3000/alumnes
```

Debe aparecer una lista de alumnos en formato JSON.

### 6. Abrir el frontend

En VS Code, hacer clic derecho sobre `frontend/login.html` y seleccionar **Open with Live Server**.

Abrir la aplicación desde:

```text
http://localhost:5500/frontend/login.html
```

Utilizar `localhost` de forma consistente. Si Live Server abre una dirección con `127.0.0.1`, cambiarla por `localhost`. Si cambia el puerto o la carpeta que sirve Live Server, ajustar `FRONTEND_URL` y reiniciar el backend.

## Arranque en siguientes sesiones

1. Abrir Docker Desktop.
2. Abrir el proyecto en VS Code.
3. Ejecutar desde `backend-express`:

```powershell
docker compose up -d db
npm start
```

4. Abrir `frontend/login.html` con Live Server.

## Usuarios de prueba

La contraseña de todos los usuarios es `1234`.

| Rol | Correo |
| --- | --- |
| Alumno | alumne@escola.test |
| Alumno | pau@escola.test |
| Alumno | joan@escola.test |
| Profesor | laura@escola.test |
| Profesor | jordi@escola.test |

## Uso

### Alumno

Iniciar sesión con una cuenta de alumno. La aplicación abre `notes.html` y muestra una tabla con el código del módulo, el nombre, la nota y el comentario. Si el comentario está vacío, muestra `Sense comentari`.

### Profesor

Iniciar sesión con una cuenta de profesor. La aplicación abre `avaluacio.html` y carga las evaluaciones de sus módulos. Cada formulario permite modificar la nota, entre 0 y 10, y el comentario. Al pulsar **Guardar**, los cambios se envían a la API.

### Cierre de sesión

Pulsar **Tancar sessió**. El frontend solicita el cierre al backend, elimina la sesión almacenada y vuelve al login.

## Sesión y permisos

El frontend guarda `token` y `usuari` en `sessionStorage`. Las peticiones protegidas envían el JWT mediante:

```http
Authorization: Bearer <token>
```

Si falta el token, las páginas privadas redirigen al login. Una respuesta 401 también limpia la sesión y provoca la redirección. El backend comprueba la validez del token y los permisos para consultar o modificar datos.

El backend admite además una cookie de autenticación HttpOnly. La implementación del frontend utiliza el token de `sessionStorage` como cabecera Bearer.

## Rutas principales de la API

| Método | Ruta | Función |
| --- | --- | --- |
| POST | `/api/auth/login` | Iniciar sesión. |
| GET | `/api/auth/me` | Consultar el usuario autenticado. |
| POST | `/api/auth/logout` | Cerrar sesión y borrar la cookie. |
| GET | `/api/moduls` | Consultar los módulos del usuario. |
| GET | `/api/notes/me` | Consultar las evaluaciones según el rol. |
| GET | `/api/notes/me/alumnes` | Consultar los alumnos del profesor. |
| GET | `/api/notes/alumnes/:id` | Consultar notas de un alumno. |
| PUT | `/api/notes/alumnes/:alumneId/moduls/:modulId` | Crear o modificar una evaluación. |

Ejemplo del cuerpo JSON para guardar una evaluación:

```json
{
  "valor": 6.75,
  "comentari": "millorable"
}
```

## Comprobaciones realizadas

- Consulta de alumnos desde el backend.
- Inicio de sesión de alumno y profesor.
- Consulta de las notas del alumno.
- Guardado de un comentario desde la vista del profesor.
- Consulta del comentario actualizado desde la cuenta del alumno.
- Redirección al login al acceder sin sesión después de cerrarla.

Para repetir la prueba de guardado, entrar como `laura@escola.test`, modificar una evaluación de Anna y guardarla. Después, entrar como `alumne@escola.test` y comprobar que aparece el cambio.

## Alcance actual

Las vistas se basan en `/api/notes/me`, que devuelve evaluaciones ya creadas. Para listar también módulos matriculados sin nota y alumnos sin evaluaciones, falta integrar `/api/moduls` y `/api/notes/me/alumnes` en el frontend y permitir crear la primera evaluación desde la interfaz.

## Problemas habituales

### No se puede conectar a localhost:5500

Iniciar Live Server desde `frontend/login.html`. El frontend y el backend se arrancan por separado.

### No se puede conectar con el servidor

Comprobar que `npm start` continúa funcionando y que `http://localhost:3000/alumnes` responde. Revisar la consola del navegador con F12 para identificar el error concreto.

### Error CORS

Comprobar que la dirección del frontend utiliza `localhost` y coincide con el origen configurado en `FRONTEND_URL`. Reiniciar el backend después de modificar `.env`.

### PostgreSQL no arranca

Comprobar que Docker Desktop está iniciado y que el puerto 5432 está disponible. Consultar el estado y los registros:

```powershell
docker compose ps
docker compose logs db
```

### Error 404 de favicon.ico

Falta el icono de la pestaña. Este recurso no interviene en las operaciones de notas.

## Detener el proyecto

- Backend: pulsar `Ctrl + C` en su terminal.
- Frontend: pulsar **Port: 5500** en la barra inferior de VS Code para detener Live Server.
- Base de datos: ejecutar desde `backend-express`:

```powershell
docker compose stop db
```

## Autoría

Frontend desarrollado por Iker para el miniproyecto de la UD 3. Backend facilitado en el material del ejercicio.
