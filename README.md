# Volkov Software — портфолио и каталог программ

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · Framer Motion · next-themes · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Что где менять

| Что | Файл |
| --- | --- |
| Имя, био, контакты, цифры в hero, адрес сайта | `src/content/site.ts` |
| Программы, версии, ссылки на скачивание, changelog | `src/content/software.ts` |
| Цвета, радиусы, тени (светлая и тёмная темы) | `src/app/globals.css` |
| Тексты «Обо мне» | `src/app/about/page.tsx` |
| Преимущества на главной | `src/components/home/features.tsx` |

## Как добавить программу

1. Добавьте объект в массив `software` в `src/content/software.ts`. Поля описаны в `src/lib/types.ts`.
2. Положите скриншоты (16:10, PNG/WebP/SVG) в `public/screenshots/<slug>/` и укажите их в `screenshots`.
3. Если нужна новая иконка, зарегистрируйте её в `src/components/software/software-icon.tsx`.

Страница `/software/<slug>`, карточка в каталоге, лента обновлений, sitemap и Open Graph-картинка появятся сами.

## Как выпустить новую версию

Добавьте вызов `release(...)` **первым** в массив `releases` программы: первый релиз считается актуальным и уходит
на главную кнопку скачивания, остальные остаются в истории как предыдущие версии.

## Заглушки, которые нужно заменить

- Имя автора, контакты и статистика в `src/content/site.ts`.
- Программы и ссылки на скачивание в `src/content/software.ts` (`DOWNLOAD_BASE` указывает на `github.com/username`).
- Скриншоты в `public/screenshots` сгенерированы скриптом `scripts/generate-screenshots.mjs`.
- Форма контактов открывает почтовый клиент (`mailto:`); бэкенда у сайта нет.

## Структура

```
src/
  app/                    маршруты: /, /software, /software/[slug], /about, /contact
    template.tsx          переходы между страницами
    sitemap.ts, robots.ts, opengraph-image.tsx
  components/
    layout/               шапка, подвал, тема, заголовок страницы
    home/                 секции главной
    software/             карточка, каталог с поиском, галерея, скачивание, changelog
    motion/               анимации появления
    ui/                   shadcn/ui
  content/                данные сайта и программ
  lib/                    типы и функции доступа к данным
```
