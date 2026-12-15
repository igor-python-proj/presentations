---
theme: seriph
title: "SQL: связи между таблицами"
kind: topic
lesson: 8
order: 3
summary: Внешний ключ и отношения один-к-одному, один-ко-многим, многие-ко-многим
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

## Зачем нужны связи?

Если хранить имя автора в каждой книге, данные дублируются:

| id | title | author |
| --- | --- | --- |
| 1 | Чистый код | Robert Martin |
| 2 | Чистая архитектура | Robert Martin |

Придётся менять имя автора сразу в нескольких строках. Лучше вынести авторов в отдельную таблицу `authors`, а в `books` хранить только `author_id`.

> Связи помогают не дублировать данные и поддерживать их целостность.

---

## Внешний ключ (Foreign Key)

**Внешний ключ** — поле одной таблицы, которое ссылается на **первичный ключ** другой таблицы.

<v-clicks>

- Таблица с внешним ключом — **дочерняя**.
- Таблица, на которую ссылаются, — **родительская**.
- `REFERENCES` переводится как «ссылается на».

</v-clicks>

<v-click>

У каждой книги один автор: в таблице `books` храним `author_id`, который указывает на автора в `authors`.

</v-click>

---
layout: two-cols
---

## Как выглядит связь

`authors`:

| id | name |
| --- | --- |
| 1 | Robert Martin |
| 2 | Dan Brown |

`books`:

| id | title | author_id |
| --- | --- | --- |
| 1 | Чистый код | 1 |
| 2 | Ангелы и демоны | 2 |
| 3 | Чистая архитектура | 1 |

::right::

`author_id` в таблице `books` ссылается на `id` в таблице `authors`.

Один автор — много книг: у Robert Martin две книги с `author_id = 1`.

---

## Внешний ключ: пример

```sql
CREATE TABLE authors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

CREATE TABLE books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author_id INTEGER,
    FOREIGN KEY (author_id) REFERENCES authors(id)
);
```

Строка `FOREIGN KEY (author_id) REFERENCES authors(id)` связывает `books.author_id` с `authors.id`.

---

## Отношения между таблицами

В реляционной базе данных таблицы связаны через первичные и внешние ключи. Это помогает поддерживать целостность данных и отражать реальные связи.

<v-clicks>

- **Один-к-одному (One-to-One)** — человек и паспорт.
- **Один-ко-многим (One-to-Many)** — автор и книги.
- **Многие-ко-многим (Many-to-Many)** — студенты и курсы.

</v-clicks>

---

## Один-к-одному (One-to-One)

Каждая запись таблицы A связана только с одной записью таблицы B, и наоборот.

**Пример:** у человека один действующий паспорт, и паспорт выдан только одному человеку.

Внешний ключ размещают в одной из таблиц и добавляют к нему ограничение `UNIQUE`:

```sql
CREATE TABLE persons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
);

CREATE TABLE passports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    passport_number TEXT UNIQUE,
    person_id INTEGER UNIQUE,
    FOREIGN KEY (person_id) REFERENCES persons(id)
);
```

---

## Один-ко-многим (One-to-Many)

Запись таблицы A может быть связана со многими записями таблицы B, но запись B — только с одной записью A.

**Пример:** один автор может написать много книг, но каждая книга написана одним автором.

Внешний ключ ставится на сторону «многих»:

```sql
CREATE TABLE authors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
);

CREATE TABLE books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    price INTEGER,
    author_id INTEGER,
    FOREIGN KEY (author_id) REFERENCES authors(id)
);
```

---

## Многие-ко-многим (Many-to-Many)

Запись таблицы A может быть связана со многими записями таблицы B, и наоборот.

**Пример:** студент может записаться на много курсов, и на одном курсе может учиться много студентов.

Для такой связи нужна третья — **связующая таблица** (junction table). В ней хранятся внешние ключи к обеим таблицам.

---

## Многие-ко-многим: пример

```sql
CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
);

CREATE TABLE courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
);

CREATE TABLE enrollments (
    student_id INTEGER,
    course_id INTEGER,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

Составной первичный ключ `(student_id, course_id)` не даёт записать студента на один курс дважды.
