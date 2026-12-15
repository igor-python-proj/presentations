---
theme: seriph
title: "SQL: агрегаты и GROUP BY"
kind: topic
lesson: 8
order: 5
summary: Агрегатные функции COUNT, SUM, AVG, MAX, MIN и группировка данных
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# SQL

## Агрегатные функции

Агрегатные функции выполняют вычисления над набором значений и возвращают одно значение.

<v-clicks>

- `COUNT()` — возвращает количество строк
- `SUM()` — возвращает сумму значений
- `AVG()` — возвращает среднее значение
- `MAX()` — возвращает максимальное значение
- `MIN()` — возвращает минимальное значение

</v-clicks>

---

## Агрегатные функции: пример

```sql
SELECT
    COUNT(*) AS total_books,
    AVG(price) AS average_price,
    MAX(price) AS max_price,
    MIN(price) AS min_price,
    SUM(price) AS total_price
FROM books;
```

Один запрос возвращает количество книг, среднюю, максимальную, минимальную и суммарную цену.

---

## Группировка данных

`GROUP BY` группирует строки по одному или нескольким столбцам. Агрегатная функция считается отдельно для каждой группы.

```sql
SELECT
    author_id,
    COUNT(*) AS total_books,
    AVG(price) AS average_price
FROM books
GROUP BY author_id;
```

Для каждого автора — количество его книг и средняя цена.

---
layout: two-cols
---

## GROUP BY: как это работает

Исходные книги:

| id | author_id | price |
| --- | --- | --- |
| 1 | 1 | 100 |
| 2 | 1 | 150 |
| 3 | 2 | 120 |

::right::

После `GROUP BY author_id`:

| author_id | total_books | average_price |
| --- | --- | --- |
| 1 | 2 | 125.0 |
| 2 | 1 | 120.0 |

Одинаковые `author_id` собираются в одну группу.
