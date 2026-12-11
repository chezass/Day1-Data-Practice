# Отчёт по индексам

## Запрос без индекса

```sql
EXPLAIN ANALYZE
SELECT *
FROM orders
WHERE user_id = 15;
```

Ожидаемый план: Seq Scan по таблице `orders`.

## Создание индекса

```sql
CREATE INDEX idx_orders_user_id ON orders(user_id);
```

## Запрос с индексом

```sql
EXPLAIN ANALYZE
SELECT *
FROM orders
WHERE user_id = 15;
```

Ожидаемый план: Index Scan / Index Only Scan по `idx_orders_user_id`.

## Составной индекс

```sql
CREATE INDEX idx_order_items_order_product
ON order_items(order_id, product_id);
```

```sql
EXPLAIN ANALYZE
SELECT oi.*, p.name
FROM order_items oi
JOIN products p ON p.id = oi.product_id
WHERE oi.order_id = 80;
```

## Вывод

- Индекс по `orders.user_id` ускоряет выборку заказов конкретного пользователя.
- Без индекса PostgreSQL сканирует всю таблицу (Seq Scan).
- С индексом используется Index Scan — заметно быстрее на больших объёмах.
- Составной индекс `(order_id, product_id)` полезен для соединений и фильтров по позициям заказа.

> Заполните фактическое время выполнения из `EXPLAIN ANALYZE` после запуска на своей базе.
