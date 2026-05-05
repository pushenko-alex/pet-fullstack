# Mini Shop Study Project

PET fullstack-проект интернет-магазина:
- **Frontend:** React + TypeScript + Vite
- **Backend:** Express.js (JavaScript)
- **Database:** MongoDB + Mongoose
- **Infra:** Docker + Docker Compose

### Docker
- отдельный контейнер для фронта
- отдельный контейнер для бэка
- отдельный контейнер для MongoDB
e
## Как запустить

### 1. Запуск контейнеров

```bash
docker compose up --build
```

После запуска будут доступны:
- frontend: `http://localhost:5173`
- backend: `http://localhost:5000`
- mongo: `mongodb://localhost:27017`
