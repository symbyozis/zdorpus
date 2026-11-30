# Клиника «Здоровье+»

Сайт на Astro. При сборке каждая страница становится отдельным HTML-файлом. Логотип и фотографии находятся в public/. Содержимое страниц встроено в HTML. Меню, слайдеры и формы используют React.

## Разработка

Используйте Node.js 24 и выполните:

    npm ci
    npm run dev

Для проверки результата выполните npm run build и npm run preview. В production публикуется содержимое dist/.

## Редактирование

Список врачей и цены УЗИ находятся в src/data/clinic.json. Компоненты прежнего дизайна находятся в src/original, src/shared и src/widgets. Для цены укажите число в рублях или оставьте null для текста «Стоимость по запросу». Маршруты и метаданные находятся в src/pages/. Общая навигация и перечень страниц для sitemap — в src/data/site.ts.

## Публикация

После push в main GitHub Actions собирает сайт для https://zdorplus.ru/ и загружает dist/ по SSH в /var/www/zdorplus. Workflow deploy-vps.yml можно также запустить вручную во вкладке Actions. Для подключения используются секреты репозитория VPS_SSH_KEY и VPS_KNOWN_HOSTS.

Блок новостей загружает последние публикации @zdorplus. Формы записи, обратной связи и вызова врача отправляют заявки через серверный Telegram Bot API. Для локального запуска укажите TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в .env.local.

На VPS Nginx передаёт запросы к /api/ службе zdorplus.service. Изменения серверного API публикуются отдельно. TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID и SITE_ORIGIN задаются в окружении серверного процесса.
