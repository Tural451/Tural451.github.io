# FROZZY GAMES — Официальный игровой портал

Проект веб-сайта независимого разработчика **FROZZY GAMES** (сборка на базе Vite Multi-Page Static Site).

## Структура
- `index.html` — главная страница (Hero «МОИ ИГРЫ. ТВОИ ПРИКЛЮЧЕНИЯ», разделы «МОИ ИГРЫ», «НОВИНКИ», «ОБО МНЕ», «СОЦСЕТИ», «ПОДДЕРЖАТЬ АВТОРА»).
- `games/index.html` — каталог игр с фильтрами.
- `games/petrik/index.html` — страница 3D-хоррора **ПЕТРИККК: КАПУСТОНЬКО** (описание, 5 глав, управление, требования, галерея с лайтбоксом, прямое скачивание ZIP).
- `donate/index.html` — страница поддержки автора.
- `public/downloads/Petrikkkk_Kapustonko_Win64.zip` — оригинальный неизменённый архив игры (`115 797 603` байт).
- `public/robots.txt`, `public/sitemap.xml`, `public/favicon.svg`, `public/site.webmanifest` — SEO-файлы для Google.

## Локальный запуск и сборка
```bash
npm install
npm run dev       # Локальный dev-сервер (http://localhost:4173)
npm run build     # Production-сборка в папку dist/
npm run preview   # Проверка production-сборки локально
```

## Индексация в Google Search Console
1. Откройте https://search.google.com/search-console и выберите «Ресурс с префиксом URL» для `https://tural451.github.io/`.
2. Подтвердите право собственности через **HTML-тег** (`<meta name="google-site-verification" content="..." />` в `index.html`) или DNS/HTML-файл.
3. После подтверждения откройте **Файлы Sitemap → Добавить новый файл Sitemap** и укажите `sitemap.xml`.
4. Нажмите **Проверка URL** для главной `/` и `/games/petrik/` → **Запросить индексирование**.
