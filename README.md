# ФабрИИк

Учебная платформа с визуальным редактором нейросетей.

В каждом модуле можно изучить теорию, пройти тест и собрать сеть из слоёв. Обучение запускается прямо в браузере, а график показывает, как меняется качество модели. В репозитории находятся веб-приложение и серверная часть на Next.js.

## Демо

<p align="center">
  <img src="./docs/media/demo-placeholder.svg" alt="Место для демонстрации редактора нейросетей" width="600">
</p>

<p align="center"><em>Сборка нейросети из слоёв, запуск обучения и график качества.</em></p>

## Что реализовано

- **Визуальный редактор.** На холсте React Flow можно соединять слои и менять их параметры. [Состояние редактора](./src/features/build-network/model/build-network-store.ts) хранит черновик схемы в браузере отдельно для каждого модуля.
- **Сборка модели.** [Схема преобразуется в последовательную модель TensorFlow.js](./src/features/train-model/lib/build-compile.ts). Порядок и параметры слоёв определяет схема, а функцию потерь и выходной слой – конфигурация задания.
- **Подготовка данных.** [CSV-парсер](./src/features/train-model/lib/dataset.ts) перемешивает выборку и записывает числа в типизированные массивы, из которых создаются тензоры признаков и целевых значений.
- **Обучение в браузере.** [TensorFlow.js использует WebGL](./src/features/train-model/lib/run.ts) и даёт браузеру обновить интерфейс между батчами. После каждой эпохи график показывает качество на обучающей и валидационной выборках.
- **Учебные модули и прогресс.** Теория хранится в [MDX](./content/modules/intro-to-neural-networks.mdx). Результаты тестов и практики сохраняются в [PostgreSQL](./prisma/schema.prisma) и отображаются в профиле.

## Стэк

**Приложение**: TypeScript · Next.js 16 (App Router) · React 19 · Tailwind CSS · shadcn/ui · MDX · FSD

**Редактор и обучение**: React Flow · TensorFlow.js · WebGL · Recharts · Zustand

**Сервер и данные**: Route Handlers · PostgreSQL · Prisma ORM · JWT (jose) · TanStack Query · React Hook Form · Zod

**Разработка и инфраструктура**: pnpm · ESLint · Stylelint · Prettier · Husky · Commitlint · Docker Compose · GitHub Actions

## Локальный запуск

Понадобятся Node.js LTS, pnpm и PostgreSQL. Проверьте, что версия Node.js подходит для Prisma. Значение в [`.nvmrc`](./.nvmrc) ниже минимальной версии для Prisma.

1. Запустите локальный PostgreSQL и создайте пустую базу `fabriic`.
2. Создайте `.env` в корне проекта. Подставьте имя и пароль пользователя локальной базы, а для `JWT_SECRET` задайте случайную строку.

   ```dotenv
   DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/fabriic
   JWT_SECRET=REPLACE_WITH_A_RANDOM_VALUE
   NEXT_PUBLIC_DOMAIN_NAME=localhost:3000
   ```

3. Установите зависимости, сгенерируйте Prisma Client и примените миграции.

   ```bash
   pnpm install --frozen-lockfile
   pnpm db:generate
   pnpm exec prisma migrate deploy
   pnpm dev
   ```

4. Откройте [http://localhost:3000](http://localhost:3000) и зарегистрируйтесь, чтобы открыть практику и сохранять прогресс.

### Датасеты для практики

CSV-файлы для обучения нужно добавить отдельно в `public/datasets/`. В [конфигурации модулей](./src/entities/module/config/modules.ts) заданы `xor.csv`, `houses.csv`, `mnist.csv` и `fashion-mnist.csv`. Для запуска конкретного упражнения достаточно соответствующего файла.

## Команды разработки

| Команда                  | Что делает                                 |
| ------------------------ | ------------------------------------------ |
| `pnpm dev`               | Запускает Next.js в режиме разработки      |
| `pnpm build`             | Собирает приложение                        |
| `pnpm lint:all`          | Запускает ESLint и Stylelint               |
| `pnpm exec tsc --noEmit` | Проверяет типы без сборки                  |
| `pnpm format`            | Форматирует файлы через Prettier           |
| `pnpm db:studio`         | Открывает Prisma Studio для локальной базы |

Для деплоя [Dockerfile](./Dockerfile) собирает Next.js в режиме standalone. Конфигурация [Docker Compose](./docker-compose.yml) запускает приложение и PostgreSQL.
