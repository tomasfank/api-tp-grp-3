# Vaultra Consulting

Sitio web de una consultora IT: catálogo de servicios, formulario de contacto y panel de administración.


| Carpeta     | Contenido                               | Documentación                            |
| ----------- | --------------------------------------- | ---------------------------------------- |
| `backend/`  | API REST con Node.js, Express y MongoDB | [backend/README.md](backend/README.md)   |
| `frontend/` | Aplicación web con React y Vite         | [frontend/README.md](frontend/README.md) |



---

## Inicio rápido (con Docker)

Solo se necesita [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y abierto. 

Desde la raíz del proyecto:

```bash
docker compose up --build
```

Este comando levanta MongoDB, el backend y el frontend, y carga los datos de ejemplo. La primera vez tarda unos minutos. No hace falta crear ningún archivo `.env`.

Cuando termina de levantar:


| Qué              | URL                                                          |
| ---------------- | ------------------------------------------------------------ |
| Sitio web        | [http://localhost:3001](http://localhost:3001)               |
| API              | [http://localhost:3000](http://localhost:3000)               |
| Estado de la API | [http://localhost:3000/health](http://localhost:3000/health) |


### Entrar al panel de administración

1. Registrarse en [http://localhost:3001/registro](http://localhost:3001/registro) con el código de invitación `VAULTRA-UADE-2026`.
2. Iniciar sesión en [http://localhost:3001/login](http://localhost:3001/login).

### Detener el proyecto

Presionar `Ctrl+C` en la terminal y después:

```bash
docker compose down      # detiene y conserva los datos
docker compose down -v   # detiene y borra los datos
```



---

## Inicio manual (sin Docker)

Requisitos: Node.js 20.19+ y MongoDB instalado localmente.

Los comandos `cp` crean el archivo `.env` a partir del ejemplo. En el símbolo del sistema de Windows se usa `copy` en lugar de `cp`. Si ya existe un `.env`, revisarlo en lugar de sobrescribirlo.

### 1. MongoDB

Es necesario contar con MongoDB instalado localmente y corriendo en el puerto `27017`.

En caso de no tenerlo instalado, se puede ejecutar con Docker, desde la raíz del proyecto:

```bash
docker compose up -d mongo
```

Para detenerlo después, también desde la raíz: `docker compose down`.

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

### 3. Frontend

En otra terminal, desde la raíz del proyecto:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

El sitio queda disponible en [http://localhost:3001](http://localhost:3001).