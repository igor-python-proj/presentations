---
theme: seriph
title: "SQLite и Python"
kind: topic
lesson: 7
order: 2
summary: Модуль sqlite3, типы данных, первичный ключ и commit
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

## Python и `sqlite3`: подключение

```python
import sqlite3

# Файл базы данных создастся автоматически
conn = sqlite3.connect('database.sqlite')
```

`connect()` открывает соединение с файлом базы данных. Если файла ещё нет, SQLite создаст его.

---

## Python и `sqlite3`: создание таблицы

```python
conn.execute('''
CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    age INTEGER,
    city TEXT
)
''')
```

- `IF NOT EXISTS` — создать таблицу, только если её ещё нет.
- `AUTOINCREMENT` — SQLite сам увеличивает `id` для новой записи.
- `NOT NULL` — поле обязательно должно быть заполнено.

---

## Python и `sqlite3`: INSERT и commit

```python
conn.execute(
    "INSERT INTO students (name, age, city) VALUES (?, ?, ?)",
    ('Askar', 22, 'Bishkek')
)

conn.commit()  # сохраняем изменения
```

- `?` — плейсхолдеры, значения передаются отдельным кортежем.
- `commit()` фиксирует изменения в файле базы данных.

---

## Python и `sqlite3`: SELECT

```python
result = conn.execute('SELECT * FROM students')
for row in result:
    print(row)
# (1, 'Askar', 22, 'Bishkek') — кортеж

for row in conn.execute('SELECT * FROM students'):
    print('id:', row[0], ', name:', row[1])
```

По умолчанию строка результата — кортеж, поэтому к значениям обращаются по индексу.

---

## Доступ к колонкам по имени

```python
conn.row_factory = sqlite3.Row
result = conn.execute('SELECT * FROM students')
for row in result:
    print('id:', row['id'], ', name:', row['name'])
    print('age:', row['age'], ', city:', row['city'])
# id: 1, name: Askar, age: 22, city: Bishkek
```

`sqlite3.Row` позволяет обращаться к колонкам по имени, как к словарю.

В конце работы соединение закрывают: `conn.close()`.

---

## Типы данных в SQLite

| Тип | Что хранит | Пример |
| --- | --- | --- |
| `INTEGER` | целые числа | `age INTEGER` |
| `TEXT` | текстовые строки | `name TEXT` |
| `REAL` | числа с плавающей точкой | `gpa REAL` |
| `BLOB` | бинарные данные: файлы, изображения | `photo BLOB` |
| `NULL` | отсутствие данных | — |

---

## Primary Key (первичный ключ)

**Primary Key** — поле (или набор полей), которое однозначно идентифицирует каждую запись в таблице.

<v-clicks>

1. Значения **уникальны** и не могут повторяться.
2. Не может быть `NULL`.
3. У таблицы может быть только один первичный ключ.

</v-clicks>

<v-click>

```sql
CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);
```

</v-click>

---

## Метод `commit`

`commit()` сохраняет изменения в базе данных.

Какие операции требуют сохранения:

- `INSERT`
- `UPDATE`
- `DELETE`
- `REPLACE`

Без `commit()` изменения не попадут в файл базы данных.
