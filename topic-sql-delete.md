---
theme: seriph
title: "SQL: DELETE"
kind: topic
lesson: 7
order: 3
summary: Удаление строк с WHERE, безопасность и commit в sqlite3
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# SQL

## DELETE: удаление данных

```sql
DELETE FROM books WHERE id = 1;
```

Удаляет книгу с `id = 1`.

`WHERE` задаёт условие: удаляются только строки, которые ему соответствуют.

---

## DELETE: условие WHERE

```sql
DELETE FROM books WHERE price > 100;
```

Удаляет все книги дороже 100.

```sql
DELETE FROM students WHERE age < 20 AND city = 'Karakol';
```

Удаляет студентов младше 20 лет **и** из города Karakol. `AND` означает, что должны выполняться оба условия.

---

## Осторожно: DELETE без WHERE

```sql
DELETE FROM books;
```

**Удаляет все строки из таблицы `books`.**

Строки нельзя вернуть обычным запросом, поэтому сначала проверяйте условие:

```sql
SELECT * FROM books WHERE id = 1;
```

---

## DELETE из Python

```python
book_id = 1

conn.execute("DELETE FROM books WHERE id = ?", (book_id,))
conn.commit()
```

- `?` защищает от SQL-инъекций — не подставляйте значения через f-строки.
- `conn.commit()` фиксирует удаление в файле базы данных.
