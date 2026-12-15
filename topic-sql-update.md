---
theme: seriph
title: "SQL: UPDATE"
kind: topic
lesson: 8
order: 2
summary: Обновление одной и нескольких строк, WHERE и commit в sqlite3
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# SQL

## UPDATE: обновление данных

```sql
UPDATE books
SET price = 100
WHERE id = 1;
```

Обновляет цену книги с `id = 1` на 100.

Изменяется только одна запись.

---

## UPDATE: несколько записей

```sql
UPDATE books SET price = 100 WHERE id IN (1, 2, 3);
```

`IN (1, 2, 3)` проверяет, входит ли `id` в список. Обновляет книги с `id` 1, 2 и 3.

```sql
UPDATE books SET price = 100 WHERE author = 'John Doe';
```

Обновляет все книги автора John Doe.

---

## Осторожно: UPDATE без WHERE

```sql
UPDATE books SET price = 100;
```

**Обновляет цену у всех книг в таблице.**

Сначала проверьте условие через `SELECT`:

```sql
SELECT * FROM books WHERE id = 1;
```

---

## UPDATE из Python

```python
conn.execute(
    "UPDATE books SET price = ? WHERE id = ?",
    (100, 1)
)
conn.commit()
```

- Используйте `?` вместо подстановки значений в строку.
- `conn.commit()` сохраняет изменения в файле базы данных.
