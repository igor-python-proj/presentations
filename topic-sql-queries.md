---
theme: seriph
title: "SQL: SELECT, WHERE, ORDER BY и LIMIT"
kind: topic
lesson: 8
order: 1
summary: Выборка, фильтрация, сортировка и ограничение количества строк
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# SQL

## SELECT: выборка данных

```sql
SELECT * FROM books;
```

`*` означает «все столбцы». Так мы получаем все записи из таблицы `books`.

```sql
SELECT title, price FROM books;
```

Выбираем только название и цену книг — конкретные столбцы перечисляем через запятую.

---

## WHERE: фильтрация строк

```sql
SELECT title, price FROM books WHERE price > 100;
```

Выбрать книги, цена которых больше 100.

```sql
SELECT * FROM students WHERE age < 20 AND city = 'Karakol';
```

Выбрать студентов младше 20 лет **и** из города Karakol.

`AND` — логическое «И»: должны выполняться оба условия. `WHERE` также используется в `UPDATE` и `DELETE`.

---

## ORDER BY и LIMIT

```sql
SELECT * FROM students ORDER BY age DESC;
```

Сортировка по возрасту по убыванию. `ASC` — по возрастанию (используется по умолчанию).

```sql
SELECT * FROM students ORDER BY city LIMIT 2;
```

Сначала сортируем студентов по городу, затем берём первые 2 строки.

---

## Порядок частей запроса

```sql
SELECT title, price
FROM books
WHERE price > 100
ORDER BY price DESC
LIMIT 5;
```

1. `SELECT` — какие столбцы получить
2. `FROM` — из какой таблицы
3. `WHERE` — какие строки оставить
4. `ORDER BY` — как отсортировать
5. `LIMIT` — сколько строк вернуть
