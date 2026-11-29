---
theme: seriph
title: "ООП: наследование"
kind: topic
lesson: 2
order: 2
summary: Принципы ООП, наследование, super() и проверка типов
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

## Принципы ООП

- Наследование (это основной принцип)
- Полиморфизм
- Инкапсуляция
- Абстракция

---

## Наследование

Наследование — это механизм, позволяющий создать новый класс на основе существующего (родительского) класса. Новый класс наследует **свойства** и **методы** родительского класса, что позволяет уменьшить дублирование кода и упрощает его модификацию.

```python
class Car:
    def drive(self):
        print("Driving ...")


class Bus(Car):
    pass


bus = Bus()
bus.drive()  # Driving ...
```

Класс `Car` является **родительским** классом, **суперклассом**, а класс `Bus` — **потомком**, **дочерним**, **подклассом** класса `Car`.

---

## Наследование

При наследовании классов в Python иногда используют `super()` для вызова родительского метода. Часто это используется в методе `__init__` для инициализации родительского класса.

```python
class Car:
    def __init__(self, model):
        self.model = model


class Bus(Car):
    def __init__(self, model, seats):
        super().__init__(model)
        self.seats = seats


bus = Bus("Toyota", 30)
print("Модель автобуса:", bus.model)  # Toyota
print("Количество мест в автобусе:", bus.seats)  # 30
```

---

## Наследование

В Python используют `type()` для определения класса объекта, но `type()` не учитывает наследование. Также `isinstance()` может показать, является ли объект экземпляром определённого класса или подкласса.

```python
class Car:
    pass


class Bus(Car):
    pass


car = Car()
bus = Bus()

print(type(car))  # <class '__main__.Car'>
print(type(bus))  # <class '__main__.Bus'>
print(isinstance(car, Car))  # True — это экземпляр Car
print(isinstance(bus, Car))  # True — это экземпляр подкласса Car
print(isinstance(bus, Bus))  # True — это экземпляр Bus
```
