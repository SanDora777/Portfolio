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
      "Мне 18. Я создаю мобильные приложения и сайты с той же концентрацией, с которой играю в шахматы и запоминаю тысячу знаков числа π.",
    available: "Открыт к проектам и сотрудничеству",
    meta: ["Портфолио", "2026", "Flutter · Web · AI"],
    viewWork: "Мои работы",
    contactMe: "Связаться",
    scroll: "Листайте",
    aboutLabel: "01 — Обо мне",
    aboutTitle: ["Точность памяти.", "Скорость кода."],
    story: [
      "Я Никита, 18-летний разработчик, который превращает идеи в готовые продукты. Я спроектировал и выпустил шесть приложений на Flutter и премиальный сайт — от первого эскиза до релиза.",
      "Я пришёл из мнемоники. Я запомнил 1000 знаков числа π и 146 статей Конституции, тренируюсь в скоростном запоминании чисел. Именно это вдохновило меня создать Mnemonik — собственное приложение для тренировки памяти.",
      "Вне экрана я играю в шахматы и работаю в мебельном магазине, где каждый день общаюсь с людьми. Я легко нахожу контакт, и это помогает понимать, что на самом деле нужно пользователям.",
    ],
    stats: [
      { value: 18, label: "Лет" },
      { value: 7, label: "Проектов" },
      { value: 4, label: "Языка" },
      { value: 1000, label: "Знаков π" },
    ],
    pathLabel: "02 — Путь",
    pathTitle: ["Откуда я иду,", "и куда."],
    path: [
      {
        when: "Школа",
        title: "Украинская школа, 11 классов",
        text: "Окончил все 11 классов украинской школы.",
      },
      {
        when: "Школа",
        title: "Немецкая школа",
        text: "Окончил обычную немецкую школу с обучением полностью на немецком. Немецкий на уровне B2.",
      },
      {
        when: "Сейчас",
        title: "Свои приложения и продажи",
        text: "Создаю собственные приложения и каждый день работаю с клиентами в мебельном магазине.",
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
        text: "Скоростное запоминание чисел и текстов. 146 статей Конституции наизусть.",
      },
      {
        title: "Люди",
        value: "Лёгкий контакт",
        text: "Ежедневная работа с клиентами научила слушать, объяснять и завоёвывать доверие.",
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
      "I'm 18. I build mobile apps and websites with the same focus I bring to the chessboard and to memorizing a thousand digits of π.",
    available: "Open to projects & collaboration",
    meta: ["Portfolio", "2026", "Flutter · Web · AI"],
    viewWork: "Selected work",
    contactMe: "Get in touch",
    scroll: "Scroll",
    aboutLabel: "01 — About",
    aboutTitle: ["Precision of memory.", "Speed of code."],
    story: [
      "I'm Nikita, an 18-year-old developer who turns ideas into finished products. I've designed and shipped six Flutter apps and a premium website, from the first sketch to release.",
      "I come from memory sports. I memorized 1,000 digits of π and 146 articles of the Constitution, and I train speed memorization of numbers. That discipline inspired Mnemonik, my own app for training memory.",
      "Away from the screen I play chess and work in a furniture store, where I talk to people every day. I connect with people easily, and that helps me understand what users actually need.",
    ],
    stats: [
      { value: 18, label: "Years old" },
      { value: 7, label: "Projects shipped" },
      { value: 4, label: "Languages" },
      { value: 1000, label: "Digits of π" },
    ],
    pathLabel: "02 — Path",
    pathTitle: ["Where I come from,", "where I'm going."],
    path: [
      {
        when: "School",
        title: "Ukrainian school, 11 grades",
        text: "Completed all 11 grades of a Ukrainian school."
      },
      {
        when: "School",
        title: "German school",
        text: "Graduated from a regular German school, taught fully in German. German at B2."
      },
      {
        when: "Now",
        title: "Independent developer & retail",
        text: "Building my own apps while working with customers every day in a furniture store.",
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
        text: "Speed memorization of numbers and texts. 146 articles of the Constitution learned by heart.",
      },
      {
        title: "People",
        value: "Easy contact",
        text: "Daily work with customers taught me to listen, explain and earn trust.",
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
      "Ich bin 18. Ich entwickle Mobile Apps und Websites mit demselben Fokus, den ich am Schachbrett habe und beim Merken von tausend Nachkommastellen von π.",
    available: "Offen für Projekte & Zusammenarbeit",
    meta: ["Portfolio", "2026", "Flutter · Web · KI"],
    viewWork: "Ausgewählte Arbeiten",
    contactMe: "Kontakt aufnehmen",
    scroll: "Scrollen",
    aboutLabel: "01 — Über mich",
    aboutTitle: ["Präzision des Gedächtnisses.", "Tempo im Code."],
    story: [
      "Ich bin Nikita, ein 18-jähriger Entwickler, der Ideen in fertige Produkte verwandelt. Ich habe sechs Flutter-Apps und eine Premium-Website konzipiert und veröffentlicht, von der ersten Skizze bis zum Release.",
      "Ich komme aus dem Gedächtnissport. Ich habe 1.000 Nachkommastellen von π und 146 Artikel der Verfassung auswendig gelernt und trainiere das schnelle Merken von Zahlen. Diese Disziplin hat mich zu Mnemonik inspiriert, meiner eigenen App für Gedächtnistraining.",
      "Abseits des Bildschirms spiele ich Schach und arbeite in einem Möbelhaus, wo ich täglich mit Menschen spreche. Ich finde leicht Kontakt zu Menschen, und das hilft mir zu verstehen, was Nutzer wirklich brauchen.",
    ],
    stats: [
      { value: 18, label: "Jahre alt" },
      { value: 7, label: "Projekte" },
      { value: 4, label: "Sprachen" },
      { value: 1000, label: "Stellen von π" },
    ],
    pathLabel: "02 — Weg",
    pathTitle: ["Woher ich komme,", "wohin ich gehe."],
    path: [
      {
        when: "Schule",
        title: "Ukrainische Schule, 11 Klassen",
        text: "Alle 11 Klassen an einer ukrainischen Schule abgeschlossen."
      },
      {
        when: "Schule",
        title: "Deutsche Schule",
        text: "Abschluss an einer regulären deutschen Schule, Unterricht komplett auf Deutsch. Deutsch auf B2."
      },
      {
        when: "Jetzt",
        title: "Eigene Apps & Einzelhandel",
        text: "Ich entwickle eigene Apps und arbeite täglich mit Kunden in einem Möbelhaus.",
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
        text: "Schnelles Merken von Zahlen und Texten. 146 Artikel der Verfassung auswendig gelernt.",
      },
      {
        title: "Menschen",
        value: "Leichter Kontakt",
        text: "Die tägliche Arbeit mit Kunden hat mich gelehrt, zuzuhören, zu erklären und Vertrauen zu gewinnen.",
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
      "Мені 18. Я створюю мобільні застосунки та сайти з тією ж концентрацією, з якою граю в шахи та запам'ятовую тисячу знаків числа π.",
    available: "Відкритий до проєктів і співпраці",
    meta: ["Портфоліо", "2026", "Flutter · Web · AI"],
    viewWork: "Мої роботи",
    contactMe: "Зв'язатися",
    scroll: "Гортайте",
    aboutLabel: "01 — Про мене",
    aboutTitle: ["Точність пам'яті.", "Швидкість коду."],
    story: [
      "Я Нікіта, 18-річний розробник, який перетворює ідеї на готові продукти. Я спроєктував і випустив шість застосунків на Flutter та преміальний сайт, від першого ескізу до релізу.",
      "Я прийшов із мнемоніки. Я запам'ятав 1000 знаків числа π і 146 статей Конституції, тренуюся у швидкісному запам'ятовуванні чисел. Саме це надихнуло мене створити Mnemonik, власний застосунок для тренування пам'яті.",
      "Поза екраном я граю в шахи та працюю в меблевому магазині, де щодня спілкуюся з людьми. Я легко знаходжу контакт, і це допомагає розуміти, що насправді потрібно користувачам.",
    ],
    stats: [
      { value: 18, label: "Років" },
      { value: 7, label: "Проєктів" },
      { value: 4, label: "Мови" },
      { value: 1000, label: "Знаків π" },
    ],
    pathLabel: "02 — Шлях",
    pathTitle: ["Звідки я йду,", "і куди."],
    path: [
      {
        when: "Школа",
        title: "Українська школа, 11 класів",
        text: "Закінчив усі 11 класів української школи."
      },
      {
        when: "Школа",
        title: "Німецька школа",
        text: "Закінчив звичайну німецьку школу з навчанням повністю німецькою. Німецька на рівні B2."
      },
      {
        when: "Зараз",
        title: "Власні застосунки та продажі",
        text: "Створюю власні застосунки та щодня працюю з клієнтами в меблевому магазині.",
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
        text: "Швидкісне запам'ятовування чисел і текстів. 146 статей Конституції напам'ять.",
      },
      {
        title: "Люди",
        value: "Легкий контакт",
        text: "Щоденна робота з клієнтами навчила слухати, пояснювати та здобувати довіру.",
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
