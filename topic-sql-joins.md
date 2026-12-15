---
theme: seriph
title: "SQL: JOIN"
kind: topic
lesson: 8
order: 4
summary: INNER, LEFT, RIGHT, FULL, CROSS и SELF JOIN, особенности SQLite
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# SQL

## JOIN: объединение таблиц

`JOIN` объединяет строки из двух или более таблиц по условию.

<v-clicks>

- `INNER JOIN`
- `LEFT JOIN`
- `RIGHT JOIN`
- `FULL JOIN`
- `CROSS JOIN`
- `SELF JOIN`

</v-clicks>

---
layout: two-cols
---

## Данные для примеров

`authors`:

| id | name |
| --- | --- |
| 1 | Robert Martin |
| 2 | Dan Brown |
| 3 | Agatha Christie |

У автора 3 нет книг.

::right::

`books`:

| id | title | author_id |
| --- | --- | --- |
| 1 | Чистый код | 1 |
| 2 | Чистая архитектура | 1 |
| 3 | Ангелы и демоны | 2 |
| 4 | Книга без автора | NULL |

У книги 4 не указан автор.

---

## INNER JOIN

Возвращает только строки с совпадениями в обеих таблицах.

```sql
SELECT books.title, authors.name AS author_name
FROM books
INNER JOIN authors ON books.author_id = authors.id;
```

`ON` задаёт условие объединения. В результат попадут 3 книги с авторами; автор без книг и книга без автора — не попадут.

---

## LEFT JOIN

Возвращает **все** строки левой таблицы и совпадающие строки правой. Если совпадения нет, справа будет `NULL`.

```sql
SELECT authors.name AS author_name, books.title
FROM authors
LEFT JOIN books ON authors.id = books.author_id;
```

В результат попадут все 3 автора. У Agatha Christie вместо названия книги будет `NULL`.

---

## RIGHT JOIN

Возвращает **все** строки правой таблицы и совпадающие строки левой. Если совпадения нет, слева будет `NULL`.

```sql
SELECT authors.name AS author_name, books.title
FROM authors
RIGHT JOIN books ON authors.id = books.author_id;
```

В результат попадут все 4 книги. У «Книги без автора» вместо имени автора будет `NULL`.

---

## RIGHT JOIN в SQLite

SQLite не поддерживает `RIGHT JOIN`. Его заменяют на `LEFT JOIN` с обратным порядком таблиц:

```sql
SELECT books.title, authors.name AS author_name
FROM books
LEFT JOIN authors ON books.author_id = authors.id;
```

Результат тот же: все книги и их авторы, если они есть.

---

## FULL JOIN

Возвращает все строки из обеих таблиц: и совпадающие, и несовпадающие. Там, где пары нет, будет `NULL`.

```sql
SELECT authors.name AS author_name, books.title
FROM authors
FULL OUTER JOIN books ON authors.id = books.author_id;
```

В результат попадут все 3 автора и все 4 книги — всего 5 строк. Agatha Christie останется без книги, а «Книга без автора» — без автора.

---

## FULL JOIN в SQLite

```sql
SELECT authors.name AS author_name, books.title
FROM authors
LEFT JOIN books ON authors.id = books.author_id
UNION
SELECT authors.name AS author_name, books.title
FROM books
LEFT JOIN authors ON books.author_id = authors.id;
```

`UNION` объединяет результаты двух `SELECT` и убирает одинаковые строки.

---

## CROSS JOIN

Возвращает все возможные комбинации строк двух таблиц — декартово произведение.

```sql
SELECT colors.color, sizes.size
FROM colors
CROSS JOIN sizes;
```

Например, все комбинации цветов и размеров одежды.

> Такое произведение может дать очень много строк — используйте с осторожностью.

---

## SELF JOIN

`SELF JOIN` — соединение таблицы с самой собой. Псевдонимы помогают различать две роли одной таблицы.

```sql
SELECT e.name AS employee, m.name AS manager
FROM employees AS e
LEFT JOIN employees AS m ON e.manager_id = m.id;
```

Например, у сотрудника может быть руководитель из той же таблицы `employees`.
