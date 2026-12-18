import type { Locale } from "./types";

export interface Profile {
  role: string;
  heroLead: string;
  available: string;
  meta: string[];
  viewWork: string;
  contactMe: string;
  scroll: string;
  aboutLabel: string;
  aboutTitle: [string, string];
  story: string[];
  stats: { value: number; suffix?: string; label: string }[];
  pathLabel: string;
  pathTitle: [string, string];
  path: { when: string; title: string; text: string }[];
  mindLabel: string;
  mindTitle: [string, string];
  mind: { title: string; value: string; text: string }[];
  languagesLabel: string;
  languages: { name: string; level: string; percent: number }[];
  workLabel: string;
  contactLabel: string;
  contactTitle: [string, string];
  contactText: string;
  marquee: string[];
}

const marquee = [
  "Flutter",
  "Dart",
  "TypeScript",
  "React",
  "Next.js",
  "Firebase",
  "Tailwind CSS",
  "AI Integration",
  "UI / UX",
  "Memory Sports",
  "Chess",
];

export const profiles: Record<Locale, Profile> = {
  ru: {
    role: "Разработчик и мнемонист",
    heroLead:
      "Мне 18. Я создаю мобильные приложения и сайты с той же концентрацией, с которой играю в шахматы и тренируюсь в скоростном запоминании.",
    available: "Открыт к проектам и сотрудничеству",
    meta: ["Портфолио", "2026", "Flutter · Web · AI"],
    viewWork: "Мои работы",
    contactMe: "Связаться",
    scroll: "Листайте",
    aboutLabel: "01 — Обо мне",
    aboutTitle: ["Точность памяти.", "Скорость кода."],
    story: [
      "Я Никита, 18-летний разработчик, который превращает идеи в готовые продукты. Я проектирую и создаю мобильные приложения на Flutter, а также сайты — от первого эскиза до релиза.",
      "Я занимаюсь мнемоникой, а точнее скоростным запоминанием. Именно это вдохновило меня создать Mnemonik — собственное приложение для тренировки памяти.",
      "Вне экрана я играю в шахматы. Я легко нахожу контакт, и это помогает понимать, что на самом деле нужно пользователям.",
    ],
    stats: [
      { value: 18, label: "Лет" },
      { value: 7, label: "Проектов" },
      { value: 4, label: "Языка" },
    ],
    pathLabel: "02 — Путь",
    pathTitle: ["Откуда я иду,", "и куда."],
    path: [
      {
        when: "Школа",
        title: "Украинская школа",
        text: "Полное общее среднее образование.",
      },
      {
        when: "Школа",
        title: "Немецкая школа",
        text: "Окончил немецкую школу.",
      },
      {
        when: "Сейчас",
        title: "Независимый разработчик",
        text: "Проектирую и создаю собственные приложения и сайты.",
      },
      {
        when: "Дальше",
        title: "Бакалавриат: экономика и информатика",
        text: "Учёба в университете на стыке бизнеса и технологий.",
      },
      {
        when: "Потом",
        title: "Магистратура: искусственный интеллект",
        text: "Двухлетняя магистерская программа по искусственному интеллекту на английском языке.",
      },
    ],
    mindLabel: "03 — Мышление",
    mindTitle: ["За пределами", "кода."],
    mind: [
      {
        title: "Шахматы",
        value: "~2000 Elo",
        text: "Расчёт, стратегия и терпение — те же навыки, что ведут к чистой архитектуре.",
      },
      {
        title: "Мнемоника",
        value: "1000 знаков π",
        text: "Сотни цифр на скорость, 1000 знаков числа π и все 146 статей Основного закона Германии наизусть.",
      },
      {
        title: "Люди",
        value: "Лёгкий контакт",
        text: "Умею слушать, понятно объяснять и быстро завоёвывать доверие.",
      },
    ],
    languagesLabel: "Языки",
    languages: [
      { name: "Русский", level: "Родной", percent: 100 },
      { name: "Украинский", level: "Родной", percent: 100 },
      { name: "Немецкий", level: "B2", percent: 75 },
      { name: "Английский", level: "Рабочий уровень", percent: 75 },
    ],
    workLabel: "04 — Работы",
    contactLabel: "05 — Контакты",
    contactTitle: ["Создадим", "что-то вместе."],
    contactText: "Проект, идея или просто разговор — напишите мне, я быстро отвечу.",
    marquee,
  },
  en: {
    role: "Developer & memory athlete",
    heroLead:
      "I'm 18. I build mobile apps and websites with the same focus I bring to the chessboard and to speed memorization.",
    available: "Open to projects & collaboration",
    meta: ["Portfolio", "2026", "Flutter · Web · AI"],
    viewWork: "Selected work",
    contactMe: "Get in touch",
    scroll: "Scroll",
    aboutLabel: "01 — About",
    aboutTitle: ["Precision of memory.", "Speed of code."],
    story: [
      "I'm Nikita, an 18-year-old developer who turns ideas into finished products. I design and build mobile apps on Flutter as well as websites, from the first sketch to release.",
      "I'm into mnemonics, specifically speed memorization. That discipline inspired Mnemonik, my own app for training memory.",
      "Away from the screen I play chess. I connect with people easily, and that helps me understand what users actually need.",
    ],
    stats: [
      { value: 18, label: "Years old" },
      { value: 7, label: "Projects shipped" },
      { value: 4, label: "Languages" },
    ],
    pathLabel: "02 — Path",
    pathTitle: ["Where I come from,", "where I'm going."],
    path: [
      {
        when: "School",
        title: "Ukrainian school",
        text: "Complete secondary education."
      },
      {
        when: "School",
        title: "German school",
        text: "Graduated from a German school."
      },
      {
        when: "Now",
        title: "Independent developer",
        text: "Designing and building my own apps and websites.",
      },
      {
        when: "Next",
        title: "B.Sc. Economics & Computer Science",
        text: "University studies at the intersection of business and technology.",
      },
      {
        when: "Then",
        title: "M.Sc. Artificial Intelligence",
        text: "A two-year, English-taught master's programme in AI.",
      },
    ],
    mindLabel: "03 — Mind",
    mindTitle: ["Beyond", "the code."],
    mind: [
      {
        title: "Chess",
        value: "~2000 Elo",
        text: "Calculation, strategy and patience: the same skills that lead to clean architecture.",
      },
      {
        title: "Mnemonics",
        value: "1,000 digits of π",
        text: "Hundreds of digits memorized at speed, 1,000 digits of π and all 146 articles of the German Basic Law by heart.",
      },
      {
        title: "People",
        value: "Easy contact",
        text: "I listen, explain clearly and build trust quickly.",
      },
    ],
    languagesLabel: "Languages",
    languages: [
      { name: "Ukrainian", level: "Native", percent: 100 },
      { name: "Russian", level: "Native", percent: 100 },
      { name: "German", level: "B2", percent: 75 },
      { name: "English", level: "Professional", percent: 75 },
    ],
    workLabel: "04 — Work",
    contactLabel: "05 — Contact",
    contactTitle: ["Let's build", "something."],
    contactText:
      "A project, an idea or just a conversation: write to me and I'll answer quickly.",
    marquee,
  },
  de: {
    role: "Entwickler & Gedächtnissportler",
    heroLead:
      "Ich bin 18. Ich entwickle Mobile Apps und Websites mit demselben Fokus, den ich am Schachbrett und beim Schnellmerken habe.",
    available: "Offen für Projekte & Zusammenarbeit",
    meta: ["Portfolio", "2026", "Flutter · Web · KI"],
    viewWork: "Ausgewählte Arbeiten",
    contactMe: "Kontakt aufnehmen",
    scroll: "Scrollen",
    aboutLabel: "01 — Über mich",
    aboutTitle: ["Präzision des Gedächtnisses.", "Tempo im Code."],
    story: [
      "Ich bin Nikita, ein 18-jähriger Entwickler, der Ideen in fertige Produkte verwandelt. Ich konzipiere und entwickle Mobile Apps mit Flutter und auch Websites, von der ersten Skizze bis zum Release.",
      "Ich beschäftige mich mit Mnemotechnik, genauer gesagt mit Schnellmerken. Diese Disziplin hat mich zu Mnemonik inspiriert, meiner eigenen App für Gedächtnistraining.",
      "Abseits des Bildschirms spiele ich Schach. Ich finde leicht Kontakt zu Menschen, und das hilft mir zu verstehen, was Nutzer wirklich brauchen.",
    ],
    stats: [
      { value: 18, label: "Jahre alt" },
      { value: 7, label: "Projekte" },
      { value: 4, label: "Sprachen" },
    ],
    pathLabel: "02 — Weg",
    pathTitle: ["Woher ich komme,", "wohin ich gehe."],
    path: [
      {
        when: "Schule",
        title: "Ukrainische Schule",
        text: "Vollständige Sekundarbildung."
      },
      {
        when: "Schule",
        title: "Deutsche Schule",
        text: "Abschluss an einer deutschen Schule."
      },
      {
        when: "Jetzt",
        title: "Unabhängiger Entwickler",
        text: "Ich konzipiere und entwickle eigene Apps und Websites.",
      },
      {
        when: "Als Nächstes",
        title: "B.Sc. Wirtschaftsinformatik",
        text: "Studium an der Schnittstelle von Wirtschaft und Informatik.",
      },
      {
        when: "Danach",
        title: "M.Sc. Künstliche Intelligenz",
        text: "Ein zweijähriger, englischsprachiger Master in KI.",
      },
    ],
    mindLabel: "03 — Denken",
    mindTitle: ["Jenseits", "des Codes."],
    mind: [
      {
        title: "Schach",
        value: "~2000 Elo",
        text: "Berechnung, Strategie und Geduld: dieselben Fähigkeiten, die zu sauberer Architektur führen.",
      },
      {
        title: "Mnemotechnik",
        value: "1.000 Stellen von π",
        text: "Hunderte Ziffern im Schnellmerken, 1.000 Stellen von π und alle 146 Artikel des Grundgesetzes auswendig.",
      },
      {
        title: "Menschen",
        value: "Leichter Kontakt",
        text: "Ich höre zu, erkläre klar und gewinne schnell Vertrauen.",
      },
    ],
    languagesLabel: "Sprachen",
    languages: [
      { name: "Ukrainisch", level: "Muttersprache", percent: 100 },
      { name: "Russisch", level: "Muttersprache", percent: 100 },
      { name: "Deutsch", level: "B2", percent: 75 },
      { name: "Englisch", level: "Verhandlungssicher", percent: 75 },
    ],
    workLabel: "04 — Arbeiten",
    contactLabel: "05 — Kontakt",
    contactTitle: ["Lass uns etwas", "bauen."],
    contactText:
      "Ein Projekt, eine Idee oder einfach ein Gespräch: Schreib mir, ich antworte schnell.",
    marquee,
  },
  uk: {
    role: "Розробник і мнемоніст",
    heroLead:
      "Мені 18. Я створюю мобільні застосунки та сайти з тією ж концентрацією, з якою граю в шахи та тренуюся у швидкісному запам'ятовуванні.",
    available: "Відкритий до проєктів і співпраці",
    meta: ["Портфоліо", "2026", "Flutter · Web · AI"],
    viewWork: "Мої роботи",
    contactMe: "Зв'язатися",
    scroll: "Гортайте",
    aboutLabel: "01 — Про мене",
    aboutTitle: ["Точність пам'яті.", "Швидкість коду."],
    story: [
      "Я Нікіта, 18-річний розробник, який перетворює ідеї на готові продукти. Я проєктую та створюю мобільні застосунки на Flutter, а також сайти, від першого ескізу до релізу.",
      "Я займаюся мнемонікою, а точніше швидкісним запам'ятовуванням. Саме це надихнуло мене створити Mnemonik, власний застосунок для тренування пам'яті.",
      "Поза екраном я граю в шахи. Я легко знаходжу контакт, і це допомагає розуміти, що насправді потрібно користувачам.",
    ],
    stats: [
      { value: 18, label: "Років" },
      { value: 7, label: "Проєктів" },
      { value: 4, label: "Мови" },
    ],
    pathLabel: "02 — Шлях",
    pathTitle: ["Звідки я йду,", "і куди."],
    path: [
      {
        when: "Школа",
        title: "Українська школа",
        text: "Повна загальна середня освіта."
      },
      {
        when: "Школа",
        title: "Німецька школа",
        text: "Закінчив німецьку школу."
      },
      {
        when: "Зараз",
        title: "Незалежний розробник",
        text: "Проєктую та створюю власні застосунки й сайти.",
      },
      {
        when: "Далі",
        title: "Бакалавр: економіка та інформатика",
        text: "Навчання в університеті на перетині бізнесу та технологій.",
      },
      {
        when: "Потім",
        title: "Магістр: штучний інтелект",
        text: "Дворічна магістерська програма зі штучного інтелекту англійською мовою.",
      },
    ],
    mindLabel: "03 — Мислення",
    mindTitle: ["Поза", "кодом."],
    mind: [
      {
        title: "Шахи",
        value: "~2000 Elo",
        text: "Розрахунок, стратегія і терпіння: ті самі навички, що ведуть до чистої архітектури.",
      },
      {
        title: "Мнемоніка",
        value: "1000 знаків π",
        text: "Сотні цифр на швидкість, 1000 знаків числа π та всі 146 статей Основного закону Німеччини напам'ять.",
      },
      {
        title: "Люди",
        value: "Легкий контакт",
        text: "Вмію слухати, зрозуміло пояснювати й швидко здобувати довіру.",
      },
    ],
    languagesLabel: "Мови",
    languages: [
      { name: "Українська", level: "Рідна", percent: 100 },
      { name: "Російська", level: "Рідна", percent: 100 },
      { name: "Німецька", level: "B2", percent: 75 },
      { name: "Англійська", level: "Робочий рівень", percent: 75 },
    ],
    workLabel: "04 — Роботи",
    contactLabel: "05 — Контакти",
    contactTitle: ["Створімо", "щось разом."],
    contactText:
      "Проєкт, ідея чи просто розмова: напишіть мені, я швидко відповім.",
    marquee,
  },
};
