// Everything personal lives here: change the name, texts and links in one place.
export const site = {
  name: "Volkov Software",
  shortName: "volkov.dev",
  url: "https://volkov.dev",
  author: {
    name: "Алекс Волков",
    role: "Независимый разработчик десктопного софта",
    location: "Работаю удалённо, UTC+3",
    bio: "Я делаю небольшие, быстрые и аккуратные программы для Windows, macOS и Linux. Без телеметрии, подписок и лишних кнопок — только то, что решает задачу.",
  },
  description:
    "Портфолио и каталог программ Алекса Волкова: быстрые нативные утилиты для Windows, macOS и Linux. Скачивайте актуальные и предыдущие версии.",
  contacts: {
    email: "hello@volkov.dev",
    telegram: "https://t.me/username",
    github: "https://github.com/username",
  },
  stats: [
    { value: "6", label: "программ в каталоге" },
    { value: "120K+", label: "скачиваний" },
    { value: "8 лет", label: "в разработке" },
    { value: "0", label: "трекеров и рекламы" },
  ],
} as const;

export const navigation = [
  { href: "/software", label: "Программы" },
  { href: "/about", label: "Обо мне" },
  { href: "/contact", label: "Контакты" },
] as const;
