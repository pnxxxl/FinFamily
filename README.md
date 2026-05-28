# FinFamily

FinFamily - веб-приложение для учета личных и семейных финансов. В нем можно вести доходы и расходы, управлять кошельками, ставить финансовые цели, создавать семью по коду приглашения и смотреть аналитику по операциям.

## Возможности

- регистрация, вход и JWT-авторизация;
- личный профиль с именем, аватаром и сменой пароля;
- личные кошельки: наличные, карта, сберегательный счет;
- учет личных доходов и расходов по категориям;
- создание собственных категорий доходов и расходов;
- финансовые цели и пополнение целей;
- переводы между кошельками;
- создание семьи и вступление в семью по invite-коду;
- семейный счет, семейные расходы и семейные цели;
- выбор источника семейного расхода: личный кошелек или общий семейный счет;
- дашборд с месячной статистикой;
- отчеты, графики и экспорт аналитики в CSV;
- Docker Compose для локального запуска frontend, backend и PostgreSQL.

## Технологии

**Backend**

- Python 3.12
- Django 5.1
- Django REST Framework
- Simple JWT
- PostgreSQL
- django-cors-headers
- Pillow
- Gunicorn для production-сборки

**Frontend**

- React 18
- Vite
- React Router
- Recharts
- Lucide React
- CSS без отдельного UI-фреймворка

**Инфраструктура**

- Docker
- Docker Compose
- Nginx для production frontend-образа

## Структура проекта

```text
FinFamily/
  backend/                 # Django REST API
    apps/
      users/               # пользователи, профиль, семьи
      wallets/             # кошельки, семейный счет, переводы
      categories/          # категории доходов и расходов
      transactions/        # операции: доходы и расходы
      goals/               # личные и семейные финансовые цели
      reports/             # аналитика и отчеты
      shared/              # bootstrap-данные для frontend
    core/                  # настройки и корневые URL Django
    media/                 # загружаемые файлы пользователя
    Dockerfile
    Dockerfile.prod
    manage.py
    requirements.txt
  frontend/                # React-приложение
    src/
      api/                 # клиент для запросов к backend
      components/          # общие UI-компоненты
      contexts/            # AuthContext и AppDataContext
      pages/               # страницы приложения
      utils/               # форматирование дат, денег и процентов
    Dockerfile
    Dockerfile.prod
    nginx.conf
    package.json
  docker-compose.yml       # локальная разработка
  .env.example
  README.md
```

## Быстрый запуск через Docker

Перед запуском нужен установленный Docker и Docker Compose.

1. Скопируйте файл переменных окружения:

```bash
cp .env.example .env
```

На Windows в PowerShell:

```powershell
Copy-Item .env.example .env
```

2. Запустите проект:

```bash
docker compose up --build
```

3. Откройте приложение:

```text
Frontend:     http://localhost:5173
Backend API:  http://localhost:8000/api
Django admin: http://localhost:8000/admin
```

Backend-контейнер автоматически выполняет миграции при старте.

## Переменные окружения

Основной шаблон находится в `.env.example`.

```env
POSTGRES_DB=finfamily
POSTGRES_USER=finfamily
POSTGRES_PASSWORD=change-me
POSTGRES_HOST=db
POSTGRES_PORT=5432

DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=1
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1,backend
DJANGO_CORS_ALLOW_ALL=1
DJANGO_CORS_ALLOWED_ORIGINS=http://localhost:5173

VITE_API_BASE=http://localhost:8000/api
```

Для локальной разработки можно оставить значения из примера, но перед публикацией или деплоем нужно заменить `DJANGO_SECRET_KEY` и пароль PostgreSQL.

## Полезные команды

Запустить контейнеры:

```bash
docker compose up --build
```

Остановить контейнеры:

```bash
docker compose down
```

Применить миграции вручную:

```bash
docker compose exec backend python manage.py migrate
```

Создать администратора Django:

```bash
docker compose exec backend python manage.py createsuperuser
```

Открыть shell Django:

```bash
docker compose exec backend python manage.py shell
```

Собрать frontend:

```bash
cd frontend
npm install
npm run build
```

## Локальный запуск без Docker

Этот вариант удобен для разработки, если PostgreSQL уже установлен локально.

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

На Windows активация окружения:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend будет доступен на `http://localhost:5173`.

## Основные API-маршруты

Все маршруты backend начинаются с `/api`.

### Пользователи и семьи

```text
POST   /api/users/auth/register/
POST   /api/users/auth/login/
POST   /api/users/auth/logout/
POST   /api/users/auth/refresh/
GET    /api/users/profile/
PATCH  /api/users/profile/update/
POST   /api/users/profile/change-password/
POST   /api/users/family/create/
POST   /api/users/family/join/
POST   /api/users/family/leave/
DELETE /api/users/family/members/<membership_id>/
```

### Кошельки

```text
GET  /api/wallets/overview/
POST /api/wallets/card-balance/
POST /api/wallets/transfer/
```

### Категории

```text
GET    /api/categories/
POST   /api/categories/
PATCH  /api/categories/<id>/
DELETE /api/categories/<id>/
```

### Операции

```text
GET    /api/transactions/
POST   /api/transactions/
PATCH  /api/transactions/<id>/
DELETE /api/transactions/<id>/
GET    /api/transactions/dashboard/
```

### Цели

```text
GET    /api/goals/
POST   /api/goals/
PATCH  /api/goals/<id>/
DELETE /api/goals/<id>/
POST   /api/goals/<id>/contribute/
```

### Отчеты и общие данные

```text
GET /api/reports/analytics/
GET /api/shared/bootstrap/
```

`/api/shared/bootstrap/` возвращает основные данные для интерфейса: профиль, кошельки, категории, операции, цели, семейный счет и историю переводов.

## Как устроена логика данных

При регистрации пользователя создается рабочее пространство: личные кошельки и стартовые категории. Наличные считаются неограниченным источником, карта и сберегательный счет имеют баланс.

Операции делятся на:

- `income` - доход;
- `expense` - расход;
- `personal` - личная операция;
- `family` - семейная операция.

Семейные данные доступны только участникам семьи. У семьи есть invite-код, список участников и общий семейный счет.

Цели бывают личными и семейными. Пополнение цели сохраняется отдельной записью `GoalContribution` и увеличивает накопленную сумму цели.