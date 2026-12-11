# Практика 1 · Архитектура данных. Выполнено: Липская Е.Ю., Абдуллаев Р.И.

Репозиторий по практике: SQL-схема, эксперимент с индексами, документная модель / кэш и парсер открытого API.

## Структура

```
day1-data-practice/
├── .gitignore
├── requirements.txt
├── README.md
├── sql/
│   ├── schema.sql
│   ├── seed.sql
│   ├── queries.sql
│   └── index_report.md
├── nosql/
│   ├── seed_mongo.js
│   ├── comparison.md
│   └── cache_stub.py
└── parser/
    └── fetch_users.py
```

## Установка

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

## Задание 1 · SQL

Схема из пяти таблиц: `categories`, `users`, `products`, `orders`, `order_items`.

Применить к PostgreSQL (база `practice`):

```powershell
# schema + seed (пример)
Get-Content sql\schema.sql -Raw | psql -U postgres -h localhost -d practice
Get-Content sql\seed.sql -Raw | psql -U postgres -h localhost -d practice
```

Выборки: `sql/queries.sql`.  
Отчёт по индексам: `sql/index_report.md`.

## Задание 2 · MongoDB и Redis

- Модель документа (заказ целиком): `nosql/seed_mongo.js`
- Сравнение с SQL: `nosql/comparison.md`
- Кэш с TTL: `nosql/cache_stub.py`

```powershell
# Redis (Docker)
docker run --name redis-practice -p 6379:6379 -d redis:7-alpine
python nosql\cache_stub.py
```

## Задание 3 · Парсер

Источник: [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)

```powershell
python parser\fetch_users.py
```

Обрабатывает: таймаут, HTTP-ошибки, неверный JSON/структуру.  
Результат: `parser/users.db` и `parser/users.csv`.

## Ретроспектива

1. SQL-схема: 5 таблиц с FK (пользователь → заказы → позиции → товар → категория).
2. Индекс по `orders.user_id` ускоряет выборку заказов пользователя (Index Scan вместо Seq Scan).
3. Документная модель удобнее, когда нужен заказ целиком одним чтением.
4. TTL Redis уместен для кэша (имя товара, снимок заказа); данные сами истекают, в отличие от постоянного хранения в БД.
5. Парсер повторяет запрос при ошибках сети/таймаута и проверяет, что ответ — список.
