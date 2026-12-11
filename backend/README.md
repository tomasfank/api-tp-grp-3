# Vaultra Consulting Backend

API REST construida con Node.js, Express y MongoDB que expone los datos y la lógica de negocio del sitio.

> Para levantar el proyecto completo (backend, frontend, MongoDB y datos de
> ejemplo) con un solo comando, ver el [README principal](../README.md).

## Requisitos previos

- Node.js 20.19+
- MongoDB en ejecución (local o vía Docker)

## Configuración

Copiá el archivo de ejemplo de variables de entorno y ajustá los valores:

```bash
cp .env.example .env
```

## Setup manual

```bash
npm install
npm run seed
npm run dev
```


## Seed de datos

El seeder se conecta a la base de datos indicada por `MONGODB_URI`, inserta los
datos y se desconecta al finalizar. Precarga:

- Al menos **4 categorías**: Cloud, Seguridad, Desarrollo e Infraestructura.
- Al menos **20 servicios** distribuidos entre las categorías, cada uno con
nombre, descripción, al menos una URL de imagen, precio y estado `active`.
- Un registro de **BusinessInfo** de Vaultra Consulting con nombre, descripción
y datos de contacto.
- El **código de invitación** `VAULTRA-UADE-2026`, necesario para registrar
administradores (ver [Registro con código de invitación](#registro-con-código-de-invitación)).

El seeder es **idempotente**: verifica los conteos de cada colección antes de
insertar, por lo que ejecutarlo varias veces no genera duplicados ni errores.
Si una colección ya tiene datos, no se vuelve a cargar. Aun así, el seeder agrega
el código de invitación si falta y reemplaza las imágenes de ejemplo antiguas de
los servicios.

> Asegurate de tener MongoDB en ejecución y `MONGODB_URI` correctamente
> configurado antes de correr el seeder.

## Registro con código de invitación

Crear una cuenta de administrador (`POST /api/auth/register`) requiere un
**código de invitación**. Los códigos se guardan en la colección
`invitationcodes` de MongoDB y **no tienen vencimiento ni límite de usos**: si
el código existe en la base, se puede usar para registrar cualquier cantidad de
cuentas.

> **Código de invitación:** `VAULTRA-UADE-2026`
>
> Lo carga automáticamente `npm run seed`. Usalo en el campo "Código de invitación" del formulario de registro del frontend.



## Tests

```bash
npm test                # toda la suite
npm run test:coverage   # con reporte de cobertura
```

## Setup con Docker

El [`docker-compose.yaml` de la raíz](../docker-compose.yaml) levanta el proyecto
completo (ver el [README principal](../README.md)).

Para levantar solo la API junto con MongoDB, desde esta carpeta y con el archivo
`.env` ya creado:

```bash
docker compose up --build
```

En este caso los datos de ejemplo se cargan aparte, desde otra terminal:

```bash
docker compose exec api node dist/seed/seeder.js
```

Esta variante:

- No expone MongoDB al host y usa su propia `MONGODB_URI`, no la del `.env`.
- No recibe `FRONTEND_URL` del `.env`: CORS queda en `http://localhost:3001`.
- No puede correr a la vez que el compose de la raíz, porque ambos usan el puerto
  `3000`.
