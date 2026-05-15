# laboratorio-1

Bienvenido al repositorio **laboratorio-1**. Este documento describe los pasos básicos para levantar el proyecto utilizando Docker Compose.

---

## 🐳 Requisitos previos

- [Docker](https://docs.docker.com/get-docker/) instalado (v20.10 o superior)
- [Docker Compose](https://docs.docker.com/compose/install/) instalado (v2.0 o superior)

---

## 🚀 Instrucciones de uso con Docker Compose

### 1. Clonar el repositorio

```bash
git clone https://github.com/Nahuelone/laboratorio-1.git
cd laboratorio-1
```

### 2. Configurar variables de entorno

Copiá el archivo de ejemplo y editá las variables según tu entorno:

```bash
cp .env.example .env
```

### 3. Construir las imágenes

```bash
docker compose build
```

### 4. Levantar los servicios

```bash
docker compose up -d
```

> El flag `-d` ejecuta los contenedores en segundo plano (modo *detached*).

### 5. Ver los logs

```bash
docker compose logs -f
```

### 6. Detener los servicios

```bash
docker compose down
```

> Para eliminar también los volúmenes: `docker compose down -v`

---

## 📁 Estructura básica del `docker-compose.yml`

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:8080"
    env_file:
      - .env
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      POSTGRES_USER: usuario
      POSTGRES_PASSWORD: contraseña
      POSTGRES_DB: laboratorio
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
```

---

## 🛠️ Comandos útiles

| Comando | Descripción |
|---|---|
| `docker compose ps` | Lista los contenedores activos |
| `docker compose restart` | Reinicia los servicios |
| `docker compose exec app bash` | Accede al contenedor de la app |
| `docker compose pull` | Actualiza las imágenes |

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia MIT.
