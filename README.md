# PAVLOV — персональное досье

Готовый адаптивный сайт на Vite. Главная страница — `/`, отдельная форма отзывов — `/review`.

## 1. Запуск на компьютере

Установите Node.js LTS, распакуйте архив, откройте папку проекта в терминале и выполните:

```bash
npm install
npm run dev
```

## 2. Подключение отзывов (Supabase)

1. Создайте проект в Supabase.
2. Откройте SQL Editor и выполните содержимое `supabase.sql`.
3. Скопируйте Project URL и anon/public key из Project Settings → API.
4. Создайте в корне файл `.env` по образцу `.env.example` и вставьте значения.
5. Не публикуйте `service_role` key и не добавляйте его в браузерный код.

Отзывы сначала получают статус `pending`. В Supabase → Table Editor → `reviews` проверьте текст и вручную измените `status` на `published`. Только опубликованные отзывы видны в досье.

### Персональные ссылки для отзывов

Для каждого клиента создавайте случайный токен длиной не менее 32 символов. Отправляйте клиенту:
`https://ВАШ-ДОМЕН/review?token=СЛУЧАЙНЫЙ_ТОКЕН`

В таблицу `review_invites` сохраняется только SHA-256 хеш токена, а не сам токен. Для генерации токена и хеша на компьютере с Node.js можно выполнить:

```bash
node -e "const c=require('crypto'); const t=c.randomBytes(32).toString('hex'); console.log('TOKEN:',t); console.log('SHA256:',c.createHash('sha256').update(t).digest('hex'))"
```

Скопируйте SHA256 в SQL Editor:

```sql
insert into public.review_invites(token_hash) values ('ВСТАВЬТЕ_SHA256_ХЕШ');
```

Клиенту отправьте TOKEN в ссылке. Токен одноразовый: после отправки отзыва повторно использовать его нельзя.

## 3. Публикация на Vercel

1. Создайте аккаунт на Vercel и новый проект, импортировав папку проекта из GitHub.
2. Framework Preset: Vite. Build Command: `npm run build`. Output Directory: `dist`.
3. В Settings → Environment Variables добавьте `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY`.
4. Нажмите Deploy. Vercel выдаст публичную ссылку.
5. После изменений в коде сделайте новый commit/push — Vercel пересоберёт сайт.

## Важно

- Главная страница не показывает отзывы со статусом `pending` или `rejected`.
- Не просите клиентов отправлять пароли, seed-фразы или приватные ключи.
- Перед NFT-сделкой отдельно согласуйте актив, сеть, сумму и порядок передачи. Операции в блокчейне могут быть необратимыми.
- Тексты об услугах и разделе «Обо мне» можно отредактировать в `src/main.js`.
