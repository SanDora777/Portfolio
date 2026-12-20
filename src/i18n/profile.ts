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
      "Мне 18. Я создаю мобильные приложения на Flutter с помощью AI и занимаюсь мнемотехникой: 1000 цифр и сотни картинок за считанные минуты.",
    available: "Открыт к проектам и сотрудничеству",
    meta: ["Портфолио", "2026", "Flutter · Web · AI"],
    viewWork: "Мои работы",
    contactMe: "Связаться",
    scroll: "Листайте",
    aboutLabel: "01 / Обо мне",
    aboutTitle: ["Точность памяти.", "Скорость кода."],
    story: [
      "Я Никита, 18-летний разработчик. Я создаю мобильные приложения на Flutter, активно используя AI, от первой идеи до релиза.",
      "Моя главная сила: мнемотехника. Я могу запомнить 1000 цифр и сотни картинок за считанные минуты. Благодаря этому навыку я выучил все 146 статей Основного закона Германии.",
      "Все эти знания я хочу передать в своём приложении Mnemonik и создать по-настоящему сильный тренажёр памяти.",
    ],
    stats: [
      { value: 18, label: "Лет" },
      { value: 7, label: "Проектов" },
      { value: 4, label: "Языка" },
    ],
    pathLabel: "02 / Путь",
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
    mindLabel: "03 / Мышление",
    mindTitle: ["За пределами", "кода."],
    mind: [
      {
        title: "Шахматы",
        value: "2100 Chess.com",
        text: "Рейтинг 2100 на Chess.com. Расчёт, стратегия и терпение каждый день.",
      },
      {
        title: "Мнемоника",
        value: "1000 знаков π",
        text: "1000 цифр и сотни картинок за считанные минуты. Все 146 статей Основного закона Германии наизусть.",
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
    workLabel: "04 / Работы",
    contactLabel: "05 / Контакты",
    contactTitle: ["Создадим", "что-то вместе."],
    contactText: "Проект, идея или просто разговор? Напишите мне, я быстро отвечу.",
    marquee,
  },
  en: {
    role: "Developer & memory athlete",
    heroLead:
      "I'm 18. I build mobile apps with Flutter and AI, and I practice mnemonics: 1,000 digits and hundreds of images in a matter of minutes.",
    available: "Open to projects & collaboration",
    meta: ["Portfolio", "2026", "Flutter · Web · AI"],
    viewWork: "Selected work",
    contactMe: "Get in touch",
    scroll: "Scroll",
    aboutLabel: "01 / About",
    aboutTitle: ["Precision of memory.", "Speed of code."],
    story: [
      "I'm Nikita, an 18-year-old developer. I build mobile apps with Flutter, using AI throughout, from the first idea to release.",
      "My main strength is mnemonics. I can memorize 1,000 digits and hundreds of images in a matter of minutes. With this skill I learned all 146 articles of the German Basic Law.",
      "I want to pass all of this knowledge on through my app Mnemonik and build a truly great memory trainer.",
    ],
    stats: [
      { value: 18, label: "Years old" },
      { value: 7, label: "Projects shipped" },
      { value: 4, label: "Languages" },
    ],
    pathLabel: "02 / Path",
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
    mindLabel: "03 / Mind",
    mindTitle: ["Beyond", "the code."],
    mind: [
      {
        title: "Chess",
        value: "2100 Chess.com",
        text: "Rated 2100 on Chess.com. Calculation, strategy and patience every day.",
      },
      {
        title: "Mnemonics",
        value: "1,000 digits of π",
        text: "1,000 digits and hundreds of images in a matter of minutes. All 146 articles of the German Basic Law by heart.",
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
    workLabel: "04 / Work",
    contactLabel: "05 / Contact",
    contactTitle: ["Let's build", "something."],
    contactText:
      "A project, an idea or just a conversation: write to me and I'll answer quickly.",
    marquee,
  },
  de: {
    role: "Entwickler & Gedächtnissportler",
    heroLead:
      "Ich bin 18. Ich entwickle Mobile Apps mit Flutter und KI und beschäftige mich mit Mnemotechnik: 1.000 Ziffern und Hunderte Bilder in wenigen Minuten.",
    available: "Offen für Projekte & Zusammenarbeit",
    meta: ["Portfolio", "2026", "Flutter · Web · KI"],
    viewWork: "Ausgewählte Arbeiten",
    contactMe: "Kontakt aufnehmen",
    scroll: "Scrollen",
    aboutLabel: "01 / Über mich",
    aboutTitle: ["Präzision des Gedächtnisses.", "Tempo im Code."],
    story: [
      "Ich bin Nikita, ein 18-jähriger Entwickler. Ich entwickle Mobile Apps mit Flutter und setze dabei konsequent auf KI, von der ersten Idee bis zum Release.",
      "Meine größte Stärke ist die Mnemotechnik. Ich kann mir 1.000 Ziffern und Hunderte Bilder in wenigen Minuten merken. Mit dieser Fähigkeit habe ich alle 146 Artikel des Grundgesetzes gelernt.",
      "All dieses Wissen möchte ich in meiner App Mnemonik weitergeben und einen wirklich starken Gedächtnistrainer schaffen.",
    ],
    stats: [
      { value: 18, label: "Jahre alt" },
      { value: 7, label: "Projekte" },
      { value: 4, label: "Sprachen" },
    ],
    pathLabel: "02 / Weg",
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
    mindLabel: "03 / Denken",
    mindTitle: ["Jenseits", "des Codes."],
    mind: [
      {
        title: "Schach",
        value: "2100 Chess.com",
        text: "Wertung 2100 auf Chess.com. Berechnung, Strategie und Geduld jeden Tag.",
      },
      {
        title: "Mnemotechnik",
        value: "1.000 Stellen von π",
        text: "1.000 Ziffern und Hunderte Bilder in wenigen Minuten. Alle 146 Artikel des Grundgesetzes auswendig.",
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
    workLabel: "04 / Arbeiten",
    contactLabel: "05 / Kontakt",
    contactTitle: ["Lass uns etwas", "bauen."],
    contactText:
      "Ein Projekt, eine Idee oder einfach ein Gespräch: Schreib mir, ich antworte schnell.",
    marquee,
  },
  uk: {
    role: "Розробник і мнемоніст",
    heroLead:
      "Мені 18. Я створюю мобільні застосунки на Flutter за допомогою AI та займаюся мнемотехнікою: 1000 цифр і сотні картинок за лічені хвилини.",
    available: "Відкритий до проєктів і співпраці",
    meta: ["Портфоліо", "2026", "Flutter · Web · AI"],
    viewWork: "Мої роботи",
    contactMe: "Зв'язатися",
    scroll: "Гортайте",
    aboutLabel: "01 / Про мене",
    aboutTitle: ["Точність пам'яті.", "Швидкість коду."],
    story: [
      "Я Нікіта, 18-річний розробник. Я створюю мобільні застосунки на Flutter, активно використовуючи AI, від першої ідеї до релізу.",
      "Моя головна сила: мнемотехніка. Я можу запам'ятати 1000 цифр і сотні картинок за лічені хвилини. Завдяки цій навичці я вивчив усі 146 статей Основного закону Німеччини.",
      "Усі ці знання я хочу передати у своєму застосунку Mnemonik і створити по-справжньому сильний тренажер пам'яті.",
    ],
    stats: [
      { value: 18, label: "Років" },
      { value: 7, label: "Проєктів" },
      { value: 4, label: "Мови" },
    ],
    pathLabel: "02 / Шлях",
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
    mindLabel: "03 / Мислення",
    mindTitle: ["Поза", "кодом."],
    mind: [
      {
        title: "Шахи",
        value: "2100 Chess.com",
        text: "Рейтинг 2100 на Chess.com. Розрахунок, стратегія і терпіння щодня.",
      },
      {
        title: "Мнемоніка",
        value: "1000 знаків π",
        text: "1000 цифр і сотні картинок за лічені хвилини. Усі 146 статей Основного закону Німеччини напам'ять.",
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
    workLabel: "04 / Роботи",
    contactLabel: "05 / Контакти",
    contactTitle: ["Створімо", "щось разом."],
    contactText:
      "Проєкт, ідея чи просто розмова: напишіть мені, я швидко відповім.",
    marquee,
  },
};
