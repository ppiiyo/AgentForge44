<div align="center">

<img src="https://raw.githubusercontent.com/ppiiyo/AgentForge44/main/public/logo.svg" alt="Логотип AgentForge44" width="160" />

# AgentForge44 (KostromAi44)

### Визуальный оркестратор мультиагентных ИИ-систем (self-hosted)

Стройте графы агентов на canvas, исполняйте код в **изолированных Docker-песочницах**, выкладывайте **REST / WebSocket API** за минуты.

[![CI](https://github.com/ppiiyo/AgentForge44/actions/workflows/ci.yml/badge.svg)](https://github.com/ppiiyo/AgentForge44/actions/workflows/ci.yml)
[![License: Proprietary](https://img.shields.io/badge/license-Proprietary-red.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)

**Языки:** [English](README.md) · [Русский](README.ru.md) · [中文](README.zh.md)

</div>

---

## Важно

- **Лицензия:** проприетарная ([LICENSE](./LICENSE)). Это **не** MIT и не open-source «для продакшена без договора».
- **Публичное демо:** восстанавливается. Старые ссылки `kostromai44.app` / `docs.kostromai44.app` **не использовать**.
- **Пилоты (30 дней):** [docs/PILOT_OFFER.md](./docs/PILOT_OFFER.md) · контакт в LICENSE (`prodazzha44@gmail.com`).
- **План продукта:** [docs/REVIVAL_PLAN.md](./docs/REVIVAL_PLAN.md)

---

## Зачем

| Проблема | Как закрывает AgentForge44 |
|---|---|
| No-code не тянет сложные ветвления и код | Canvas + узлы кода в Docker sandbox |
| LangChain/CrewAI = недели бэкенда | Graph → REST/WS API |
| SaaS = lock-in и риск данных | Self-hosted, ключи и данные у вас |
| Небезопасный exec | `cap-drop ALL`, read-only FS, лимиты RAM/time |

---

## Быстрый старт

### Docker Compose

```bash
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
# Задайте JWT_SECRET и ENCRYPTION_MASTER_KEY (≥32 символов)
docker compose up -d --build
# Обычно http://localhost:3000 — смотрите mapping в compose
```

### Локальная разработка

Нужны **Node.js ≥ 22**, **npm ≥ 10**, Docker — опционально для code-nodes.

```bash
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
npm install

# Секреты
# JWT_SECRET=$(openssl rand -base64 48)
# ENCRYPTION_MASTER_KEY=$(openssl rand -base64 48)

npm run db:push    # или db:migrate
npm run db:seed    # шаблоны: Simple Chatbot, Support Agent, Research Agent
npm run dev
```

Откройте URL из терминала (часто `http://localhost:5173` или `:3000`). Первый пользователь = admin.

---

## Шаблоны пилота (seed)

После `npm run db:seed`:

1. **Simple Chatbot** — базовый диалог  
2. **Support Agent** — классификация тикета + черновик ответа  
3. **Research Agent** — план исследования + Markdown-бриф  

Спеки: [docs/TEMPLATES_PHASE1.md](./docs/TEMPLATES_PHASE1.md)

---

## Документация

| Файл | Содержание |
|------|------------|
| [docs/REVIVAL_PLAN.md](./docs/REVIVAL_PLAN.md) | 12-недельный план |
| [docs/POSITIONING.md](./docs/POSITIONING.md) | ICP и позиционирование |
| [docs/PILOT_OFFER.md](./docs/PILOT_OFFER.md) | Оффер пилота |
| [docs/WEEK1_OWNER_CHECKLIST.md](./docs/WEEK1_OWNER_CHECKLIST.md) | Чеклист владельца |
| [docs/deployment.md](./docs/deployment.md) | Прод-деплой |
| [docs/DEPENDENCY_UPGRADE_PLAN.md](./docs/DEPENDENCY_UPGRADE_PLAN.md) | Обновление зависимостей |
| [INSTRUCTIONS.ru.md](./INSTRUCTIONS.ru.md) | Ключи API и запуск |

---

## API (кратко)

Префикс `/api/v1`: register/login, `execute/graph`, `execute/blueprint`, `runs`, `health`, `/metrics`. Swagger: `/api-docs`.

---

## Контакты

Пилот / лицензия: **prodazzha44@gmail.com** (см. LICENSE)  
Репозиторий: https://github.com/ppiiyo/AgentForge44
