import type { ChangeType, Platform, Release, Software } from "@/lib/types";

/*
 * The catalogue. To add a program, append an object to `software` below:
 * the home page, the catalogue, the program page, the sitemap and the
 * "latest updates" feed are all generated from this array.
 *
 * Screenshots live in /public/screenshots/<slug>/ (PNG, WebP or SVG).
 * Download links here point at GitHub Releases; any direct URL works.
 */

const DOWNLOAD_BASE = "https://github.com/username";

const FILE_SUFFIX: Record<Platform, string> = {
  windows: "win-x64.exe",
  macos: "mac-universal.dmg",
  linux: "linux-x86_64.AppImage",
};

function release(
  slug: string,
  version: string,
  date: string,
  sizes: Partial<Record<Platform, string>>,
  changes: [ChangeType, string][],
): Release {
  return {
    version,
    date,
    downloads: (Object.entries(sizes) as [Platform, string][]).map(([platform, size]) => {
      const fileName = `${slug}-${version}-${FILE_SUFFIX[platform]}`;
      return {
        platform,
        size,
        fileName,
        url: `${DOWNLOAD_BASE}/${slug}/releases/download/v${version}/${fileName}`,
      };
    }),
    changes: changes.map(([type, text]) => ({ type, text })),
  };
}

function shots(slug: string, alts: string[]) {
  return alts.map((alt, i) => ({ src: `/screenshots/${slug}/${i + 1}.svg`, alt }));
}

export const software: Software[] = [
  {
    slug: "pulse",
    name: "Pulse",
    tagline: "Системный монитор, который не ест систему",
    description: [
      "Pulse показывает загрузку процессора, памяти, дисков и сети в реальном времени — и сам при этом занимает меньше 30 МБ памяти. Графики обновляются плавно, а история хранится за последние 30 дней.",
      "Программа живёт в трее и подсказывает, когда какой-то процесс начинает вести себя странно: внезапно забирает память, греет процессор или активно пишет на диск.",
    ],
    category: "Система",
    icon: "activity",
    accent: ["#c6f432", "#22c55e"],
    license: "Бесплатно",
    features: [
      { title: "Живые графики", text: "CPU, RAM, GPU, диски и сеть с обновлением до 10 раз в секунду." },
      { title: "История за 30 дней", text: "Вернитесь к любому моменту и посмотрите, что нагружало систему." },
      { title: "Умные уведомления", text: "Сообщает об аномалиях, а не о каждом скачке нагрузки." },
      { title: "Виджет в трее", text: "Главные показатели всегда на виду, без открытия окна." },
      { title: "Экспорт данных", text: "Выгрузка истории в CSV и JSON для собственного анализа." },
      { title: "Низкое потребление", text: "Меньше 1% CPU и 30 МБ памяти в фоне." },
    ],
    requirements: [
      { label: "Windows", value: "10 (1909) и новее, x64" },
      { label: "macOS", value: "12 Monterey и новее, Intel и Apple Silicon" },
      { label: "Linux", value: "glibc 2.31+, x86_64" },
      { label: "Память", value: "от 100 МБ свободной RAM" },
      { label: "Диск", value: "60 МБ" },
    ],
    screenshots: shots("pulse", ["Обзор системы", "Список процессов", "Настройки уведомлений"]),
    releases: [
      release("pulse", "2.4.0", "2026-11-24", { windows: "18,4 МБ", macos: "22,1 МБ", linux: "20,6 МБ" }, [
        ["new", "Мониторинг GPU для видеокарт NVIDIA, AMD и Apple Silicon"],
        ["new", "Экспорт истории в JSON"],
        ["improved", "Графики потребляют на 40% меньше CPU"],
        ["fixed", "Неверная температура на некоторых ноутбуках с Ryzen"],
      ]),
      release("pulse", "2.3.2", "2026-09-10", { windows: "17,9 МБ", macos: "21,8 МБ", linux: "20,1 МБ" }, [
        ["fixed", "Падение при отключении внешнего диска"],
        ["fixed", "Мерцание значка в трее на Windows 11"],
      ]),
      release("pulse", "2.3.0", "2026-07-02", { windows: "17,8 МБ", macos: "21,6 МБ", linux: "20,0 МБ" }, [
        ["new", "История за 30 дней вместо 7"],
        ["improved", "Новый компактный виджет в трее"],
      ]),
      release("pulse", "2.0.0", "2026-02-14", { windows: "16,2 МБ", macos: "20,4 МБ" }, [
        ["new", "Полностью новый интерфейс"],
        ["new", "Умные уведомления об аномалиях"],
      ]),
    ],
  },
  {
    slug: "clipstack",
    name: "ClipStack",
    tagline: "Буфер обмена с памятью и поиском",
    description: [
      "ClipStack запоминает всё, что вы копируете: текст, ссылки, изображения и файлы. Нужный фрагмент находится за секунду — по тексту, приложению-источнику или дате.",
      "История хранится только на вашем устройстве и шифруется. Пароли из менеджеров паролей в неё не попадают.",
    ],
    category: "Продуктивность",
    icon: "clipboard",
    accent: ["#a78bfa", "#6366f1"],
    license: "Бесплатно",
    features: [
      { title: "Мгновенный поиск", text: "Полнотекстовый поиск по тысячам записей без задержек." },
      { title: "Закреплённые фрагменты", text: "Шаблоны ответов, реквизиты и сниппеты всегда под рукой." },
      { title: "Горячие клавиши", text: "Вся работа с историей без мыши." },
      { title: "Локальное шифрование", text: "История не покидает устройство и хранится в зашифрованном виде." },
      { title: "Исключения", text: "Приложения, из которых ничего не сохраняется." },
    ],
    requirements: [
      { label: "Windows", value: "10 и новее, x64" },
      { label: "macOS", value: "13 Ventura и новее" },
      { label: "Память", value: "от 80 МБ свободной RAM" },
      { label: "Диск", value: "40 МБ + место под историю" },
    ],
    screenshots: shots("clipstack", ["История буфера", "Поиск по записям", "Настройки приватности"]),
    releases: [
      release("clipstack", "1.8.1", "2026-11-12", { windows: "9,6 МБ", macos: "12,3 МБ" }, [
        ["improved", "Поиск стал в 3 раза быстрее на больших историях"],
        ["fixed", "Дублирование записей при копировании из Excel"],
      ]),
      release("clipstack", "1.8.0", "2026-10-01", { windows: "9,5 МБ", macos: "12,2 МБ" }, [
        ["new", "Распознавание текста на скопированных изображениях"],
        ["new", "Группы закреплённых фрагментов"],
      ]),
      release("clipstack", "1.7.0", "2026-06-18", { windows: "9,1 МБ", macos: "11,9 МБ" }, [
        ["new", "Список приложений-исключений"],
        ["improved", "Тёмная тема следует за системной"],
      ]),
    ],
  },
  {
    slug: "renamr",
    name: "Renamr",
    tagline: "Пакетное переименование без регулярок",
    description: [
      "Renamr переименовывает сотни файлов за раз по понятным правилам: нумерация, дата съёмки, замена текста, регистр. Результат виден до применения, а любое действие можно отменить.",
      "Для сложных случаев есть регулярные выражения и собственные шаблоны, которые сохраняются как пресеты.",
    ],
    category: "Файлы",
    icon: "file-pen",
    accent: ["#fb923c", "#f43f5e"],
    license: "Бесплатно",
    features: [
      { title: "Предпросмотр", text: "Видно каждое новое имя до того, как что-то изменится." },
      { title: "Отмена", text: "Полный откат последней операции одним нажатием." },
      { title: "Метаданные", text: "EXIF фотографий, теги музыки, даты создания." },
      { title: "Пресеты", text: "Сохраняйте наборы правил и применяйте их повторно." },
      { title: "Регулярные выражения", text: "Для тех, кому нужно больше, чем простые правила." },
    ],
    requirements: [
      { label: "Windows", value: "10 и новее, x64" },
      { label: "macOS", value: "12 Monterey и новее" },
      { label: "Linux", value: "glibc 2.31+, x86_64" },
      { label: "Диск", value: "35 МБ" },
    ],
    screenshots: shots("renamr", ["Правила переименования", "Предпросмотр результата", "Пресеты"]),
    releases: [
      release("renamr", "3.1.0", "2026-10-28", { windows: "7,8 МБ", macos: "10,4 МБ", linux: "9,2 МБ" }, [
        ["new", "Правило «Дата из EXIF» с настраиваемым форматом"],
        ["improved", "Обработка папок с 100 000+ файлов"],
        ["fixed", "Конфликт имён при разном регистре на macOS"],
      ]),
      release("renamr", "3.0.0", "2026-08-05", { windows: "7,5 МБ", macos: "10,1 МБ", linux: "9,0 МБ" }, [
        ["new", "Пресеты правил"],
        ["new", "Версия для Linux"],
      ]),
      release("renamr", "2.6.3", "2026-03-22", { windows: "6,9 МБ", macos: "9,6 МБ" }, [
        ["fixed", "Ошибка при переименовании файлов на сетевых дисках"],
      ]),
    ],
  },
  {
    slug: "snapframe",
    name: "Snapframe",
    tagline: "Скриншоты, которые не стыдно показать",
    description: [
      "Snapframe снимает область, окно или весь экран и сразу оформляет снимок: фон, скругления, тень, отступы. Готовая картинка — в буфере обмена через секунду.",
      "Встроенный редактор умеет стрелки, подписи, размытие и нумерованные шаги — всё, что нужно для инструкции или отчёта об ошибке.",
    ],
    category: "Продуктивность",
    icon: "camera",
    accent: ["#38bdf8", "#3b82f6"],
    license: "Бесплатно",
    features: [
      { title: "Оформление в один клик", text: "Фоны, тени и рамки окон для красивых снимков." },
      { title: "Аннотации", text: "Стрелки, текст, размытие и нумерованные шаги." },
      { title: "Съёмка с прокруткой", text: "Длинные страницы целиком в одном изображении." },
      { title: "Запись GIF и видео", text: "Короткие демонстрации без отдельной программы." },
      { title: "Копирование текста", text: "Распознавание текста с любой области экрана." },
    ],
    requirements: [
      { label: "Windows", value: "10 (2004) и новее, x64" },
      { label: "macOS", value: "13 Ventura и новее" },
      { label: "Память", value: "от 150 МБ свободной RAM" },
      { label: "Диск", value: "90 МБ" },
    ],
    screenshots: shots("snapframe", ["Редактор снимка", "Библиотека снимков", "Параметры оформления"]),
    releases: [
      release("snapframe", "1.5.0", "2026-11-03", { windows: "31,2 МБ", macos: "36,8 МБ" }, [
        ["new", "Запись экрана в GIF и MP4"],
        ["improved", "Съёмка с прокруткой работает в большем числе приложений"],
      ]),
      release("snapframe", "1.4.2", "2026-08-19", { windows: "28,7 МБ", macos: "34,0 МБ" }, [
        ["fixed", "Неверные цвета на HDR-мониторах"],
        ["fixed", "Сбой горячей клавиши после выхода из сна"],
      ]),
      release("snapframe", "1.4.0", "2026-05-27", { windows: "28,5 МБ", macos: "33,9 МБ" }, [
        ["new", "Нумерованные шаги в редакторе"],
      ]),
    ],
  },
  {
    slug: "portwatch",
    name: "Portwatch",
    tagline: "Кто занял порт 3000 — ответ за секунду",
    description: [
      "Portwatch показывает открытые порты, процессы, которые их слушают, и активные соединения. Зависший dev-сервер завершается одним нажатием.",
      "Инструмент для разработчиков и администраторов: понятная таблица вместо набора консольных команд, разных на каждой системе.",
    ],
    category: "Сеть",
    icon: "network",
    accent: ["#2dd4bf", "#0ea5e9"],
    license: "Open Source, MIT",
    features: [
      { title: "Порты и процессы", text: "Кто слушает какой порт, с какого момента и от чьего имени." },
      { title: "Завершение в один клик", text: "Освободите порт, не вспоминая PID и команды." },
      { title: "Активные соединения", text: "Куда и сколько данных отправляет каждое приложение." },
      { title: "Фильтры", text: "По порту, процессу, протоколу и адресу." },
    ],
    requirements: [
      { label: "Windows", value: "10 и новее, x64" },
      { label: "macOS", value: "12 Monterey и новее" },
      { label: "Linux", value: "ядро 5.4+, x86_64" },
      { label: "Диск", value: "25 МБ" },
    ],
    screenshots: shots("portwatch", ["Сводка по сети", "Открытые порты", "Настройки"]),
    releases: [
      release("portwatch", "0.9.0", "2026-10-15", { windows: "6,1 МБ", macos: "8,3 МБ", linux: "7,4 МБ" }, [
        ["new", "Вкладка активных соединений"],
        ["improved", "Обновление таблицы без мерцания"],
      ]),
      release("portwatch", "0.8.1", "2026-07-30", { windows: "5,8 МБ", macos: "8,0 МБ", linux: "7,1 МБ" }, [
        ["fixed", "Процессы в контейнерах Docker отображались без имени"],
      ]),
    ],
  },
  {
    slug: "tidydisk",
    name: "Tidy Disk",
    tagline: "Находит, куда делось место на диске",
    description: [
      "Tidy Disk за несколько секунд сканирует диск и показывает наглядную карту: какие папки и файлы занимают больше всего места.",
      "Дубликаты, забытые загрузки, кэши и старые сборки собраны в отдельные списки. Удаление идёт через корзину, так что ошибиться не страшно.",
    ],
    category: "Система",
    icon: "hard-drive",
    accent: ["#facc15", "#f97316"],
    license: "Бесплатно",
    features: [
      { title: "Быстрое сканирование", text: "Миллион файлов меньше чем за 10 секунд на SSD." },
      { title: "Карта диска", text: "Наглядная схема, где крупные папки видны сразу." },
      { title: "Поиск дубликатов", text: "Сравнение по содержимому, а не только по имени." },
      { title: "Безопасное удаление", text: "Всё уходит в корзину, системные файлы защищены." },
    ],
    requirements: [
      { label: "Windows", value: "10 и новее, x64" },
      { label: "macOS", value: "12 Monterey и новее" },
      { label: "Диск", value: "30 МБ" },
    ],
    screenshots: shots("tidydisk", ["Обзор диска", "Крупные файлы", "Правила очистки"]),
    releases: [
      release("tidydisk", "1.2.0", "2026-09-22", { windows: "8,9 МБ", macos: "11,5 МБ" }, [
        ["new", "Поиск дубликатов по содержимому"],
        ["improved", "Сканирование стало вдвое быстрее"],
      ]),
      release("tidydisk", "1.1.0", "2026-04-11", { windows: "8,2 МБ", macos: "10,9 МБ" }, [
        ["new", "Список кэшей и временных файлов разработчика"],
      ]),
    ],
  },
];
