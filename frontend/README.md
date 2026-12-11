# Vaultra Consulting Frontend

Aplicación web construida con React, TypeScript, Vite y Tailwind CSS que consume la [API de Vaultra Consulting](../backend/README.md).

> Para levantar el proyecto completo con un solo comando, ver el [README principal](../README.md).

## Requisitos previos

- Node.js 20.19+
- El [backend](../backend/README.md) en ejecución

## Configuración

Copiá el archivo de ejemplo de variables de entorno y ajustá los valores:

```bash
cp .env.example .env
```

## Setup

```bash
npm install
npm run dev
```

El backend solo acepta requests desde el origen indicado en su variable `FRONTEND_URL` (por defecto `http://localhost:3001`). Si el frontend corre en otro puerto, hay que actualizar esa variable.