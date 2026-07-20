# Songbook API 🎸🎶

Una API RESTful construida con [NestJS](https://nestjs.com/) para la gestión de un cancionero digital. Permite almacenar letras de canciones utilizando el formato **ChordPro**, asociarlas a múltiples etiquetas (tags) para filtrado y organizar archivos multimedia (audio/video) vinculados a cada canción.

## 🚀 Tecnologías Principales

- **Framework:** NestJS (TypeScript)
- **Base de Datos:** PostgreSQL
- **ORM:** Prisma
- **Documentación:** Swagger (OpenAPI)
- **Infraestructura:** Docker & Docker Compose

## ✨ Características

- **Gestión de Canciones:** Crea, lee, actualiza y elimina canciones.
- **Formato ChordPro Dinámico:** Guarda la letra una sola vez con los acordes (ej. `[C]Noche de [G]paz`). El parser integrado permite solicitar la letra limpia sin acordes al vuelo mediante el parámetro `?chords=false`.
- **Etiquetado Flexible:** Asocia múltiples tags a una canción (ej. `criollas`, `clásica`, `navideñas`) y busca canciones filtrando por etiquetas.
- **Gestión Multimedia:** Sube y administra archivos de audio y video relacionados a una canción usando almacenamiento local (`/uploads`).
- **Documentación Interactiva:** Accede a todos los endpoints, esquemas y pruébalos directamente desde la UI de Swagger.

## 🛠️ Requisitos Previos

- [Node.js](https://nodejs.org/) (v20 o superior recomendado)
- [Docker](https://www.docker.com/) y Docker Compose (para levantar la base de datos PostgreSQL localmente)

## 📦 Instalación y Configuración

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Levantar la base de datos:**
   Asegúrate de que Docker esté corriendo y ejecuta el siguiente comando para levantar el contenedor de PostgreSQL:
   ```bash
   docker-compose up -d db
   ```

3. **Sincronizar el esquema de la base de datos:**
   Aplica los modelos de Prisma a tu base de datos y genera el cliente:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

## ▶️ Ejecución de la Aplicación

Para iniciar el servidor en modo desarrollo (con recarga automática):

```bash
npm run start:dev
```

La API estará corriendo en el puerto configurado (por defecto `3019`).

## 📖 Documentación de la API (Swagger)

Una vez que el servidor esté en ejecución, puedes explorar e interactuar con la documentación de la API visitando:

🔗 **[http://localhost:3019/api/docs](http://localhost:3019/api/docs)**

## 📂 Estructura del Proyecto

- `src/songs/`: Lógica para la gestión de canciones.
- `src/tags/`: Lógica para la gestión de etiquetas.
- `src/media/`: Endpoints y servicios para subir archivos multimedia mediante Multer.
- `src/common/utils/`: Contiene el utilitario `chordpro.parser.ts` para procesar acordes.
- `src/prisma/`: Servicio global para interactuar con la base de datos a través de Prisma.
- `prisma/schema.prisma`: Define las entidades y relaciones de la base de datos.
