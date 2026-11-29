---
theme: seriph
title: "Git: основные команды"
kind: topic
lesson: 2
order: 1
summary: config, init, remote, status, add, commit, push
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

# GIT

## Основные команды

<v-clicks depth="3">

- один раз на компьютере для всех проектов
  - `git config --global user.name "Your Name"` — установить имя пользователя (для всех проектов, автор проектов)
  - `git config --global user.email "Your Email"` — установить электронную почту пользователя (для всех проектов, email автора проектов)
- каждый раз при создании нового проекта, **один** раз в проекте
  - `git init` — создать репозиторий
  - `git remote add origin https://github.com/username/repo.git` — добавить удалённый репозиторий (на сайте GitHub)

</v-clicks>

---

# GIT

## Основные команды

<v-clicks depth="3">

- в репозитории в любой момент
  - `git status` — проверить состояние репозитория: какие файлы были изменены, а какие ещё не отслеживаются
  - `git add .` — добавить все изменения (со всех файлов)
  - `git add lesson1.py lesson2.py lesson3.py` — добавить изменения в конкретные файлы
  - `git commit -m "commit message"` — создать коммит, сохранить изменения (со всех файлов), сделать checkpoint
    - `-m` (message) — сообщение (описание) коммита
  - `git push` — отправить изменения в удалённый репозиторий (сайт GitHub)

</v-clicks>

---
layout: two-cols
---

# GIT

### При выполнении ДЗ №2

<v-clicks depth="2">

- создать репозиторий на сайте github.com (**один раз** для проекта)
- создать репозиторий на компьютере (**один раз** для проекта)
  - `git init`
  - `git remote add origin https://github.com/username/repo.git`
    - эта ссылка будет при создании репозитория на github.com; `username` — имя пользователя на github.com, `repo` — название репозитория

</v-clicks>

::right::

### При выполнении всех ДЗ

<v-clicks depth="2">

- сделать ДЗ (файл `homework_X.py`)
  - в нём напишите Python-код
- проверить состояние репозитория
  - `git status`
- добавить изменения
  - `git add .`
- создать коммит
  - `git commit -m "First commit"`
- отправить изменения на GitHub
  - `git push origin main`

</v-clicks>
