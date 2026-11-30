---
theme: seriph
title: "ООП: инкапсуляция"
kind: topic
lesson: 3
order: 1
summary: Приватные и защищённые атрибуты, getter/setter и @property
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# ООП

## Инкапсуляция в Python

**Инкапсуляция** — это механизм, который объединяет данные (атрибуты) и методы, работающие с этими данными, в единый объект и скрывает детали реализации от пользователя.

В Python инкапсуляция достигается с помощью соглашения об именовании. Атрибуты, которые не предназначены для прямого доступа извне, именуются с одним или двумя подчёркиваниями в начале.

- `_одно_подчёркивание`: атрибут считается **защищённым** (protected) и не должен изменяться вне класса.
- `__два_подчёркивания`: атрибут считается **приватным** (private), и его имя искажается, чтобы избежать случайного переопределения в дочерних классах.

---

# ООП

## Инкапсуляция: доступ к атрибутам

<CodeFontSize />

> Доступ к <span v-mark.highlight.green>защищённым и приватным</span> атрибутам **внутри** класса возможен.

> Доступ к <span v-mark.highlight.orange>защищённым</span> атрибутам извне возможен, но не рекомендуется.

> Доступ к <span v-mark.highlight.red>приватным</span> атрибутам **извне** класса возможен при помощи искажения имени. Но тоже не рекомендуется.

```python
class Car:
    def __init__(self):
        self.__speed = 60

car = Car()
car.__speed = 10 # будет ошибка
print(car.__speed) # будет ошибка
print(car._Car__speed)  # будет 60, так делают в крайнем случае
```

> Это называется искажением имени (name mangling).

---
layout: two-cols
---

# ООП

## Инкапсуляция: getter и setter

Для нормального доступа к приватным атрибутам используются методы (getter и setter) или `@property`.

`@property` — это декоратор, который позволяет сделать метод доступным как атрибут.

Инкапсуляция полезна для защиты данных от неправильного доступа и изменения, а также для проверок данных.

::right::

```python
class Car:
    def __init__(self, max_speed):
        self.max_speed = max_speed
        self.__speed = 0  # Приватный атрибут

    def accelerate(self, acc):
        # setter
        if self.__speed + acc > self.max_speed:
            raise ValueError(
                "Скорость не может быть больше максимальной"
            )
        else:
            self.__speed += acc

    def get_speed(self):
        # getter
        return self.__speed
```

При попытке присвоить неправильное значение выше будет выброшено исключение (`ValueError`).

---

# ООП

## Инкапсуляция: @property

<CodeFontSize />

Пример с `@property`:

```python
class Car:
    def __init__(self, max_speed):
        self.max_speed = max_speed
        self.__speed = 0  # Приватный атрибут

    @property
    def speed(self):
        return self.__speed

    @speed.setter
    def speed(self, value):
        # setter
        if value > self.max_speed:
            raise ValueError("Скорость не может быть больше максимальной")
        else:
            self.__speed = value
```

При попытке присвоить неправильное значение выше будет выброшено исключение (`ValueError`).
