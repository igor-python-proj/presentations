---
theme: seriph
title: "Git: порядок работы"
kind: topic
lesson: 2
order: 4
summary: Последовательность команд в проекте
layout: default
mdc: true
transition: fade-out
colorSchema: light
---

## GIT

Порядок выполнения действий и команд в проекте:

1. `git init` — инициализация репозитория
2. создание и заполнение `.gitignore`. Если этот шаг пропустить или выполнить позже, лишние файлы будут добавлены в репозиторий
3. `git add .` — добавление изменений (любых)
4. `git commit -m "commit message"` — сохранение изменений, коммит
5. `git push` — отправка изменений на GitHub
