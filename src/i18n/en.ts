import type { Translations } from "./types";

const mnemonik: Translations["projects"]["items"]["mnemonik"] = {
  description: "A premium memory-training platform for numbers, cards, faces, and more.",
  longDescription:
    "Mnemonik is a full-featured mnemonic training app inspired by competitive memory sports. Practice six disciplines, climb through the Academy skill tree, challenge rivals in real-time duels, and grow with XP, daily quests, and global leaderboards, wrapped in a polished, multilingual experience that works offline and syncs to the cloud.",
  highlights: [
    "Six training modes: numbers, binary, words, images, cards & faces",
    "Academy skill tree with structured mnemonic lessons",
    "Real-time competitive duels synced via Firestore",
    "XP, quests, streaks & public leaderboards",
    "Mnemonic tools: number codes, memory palace routes, Pi trainer",
    "17+ theme palettes · English, German & Russian",
  ],
  screenshotCaptions: [
    "Main hub: XP, daily quests & training",
    "Image recall training session",
    "Academy learning path",
    "Competitive leaderboard",
  ],
};

const zeroDraft: Translations["projects"]["items"]["zero-draft"] = {
  description: "A constraint-based writing sprint that destroys perfectionism.",
  longDescription:
    "Zero Draft forces you to write forward, with no backspace and no mid-text edits. Stop typing for too long and your session is wiped forever. Only completed sprints survive into a local library you can organize into colored folders. Built for writers, students, and creatives who need to brain-dump without overthinking.",
  highlights: [
    "Forward-only typing: backspace blocked at the input layer",
    "Idle destruction timer erases text if you stop writing",
    "Timed sprints from 1 to 120 minutes",
    "Local Hive library with folder organization",
    "Optional naming workflow before or after each sprint",
    "18 theme palettes · EN, DE, RU & Ukrainian",
  ],
  screenshotCaptions: [
    "Home: pick a duration and start a sprint",
    "Active sprint: write forward, don't stop",
    "The method: focus, flow & brain dump",
  ],
};

const third: Translations["projects"]["items"]["third"] = {
  description: "Holistic wellness scoring across Health, Mind, and Career.",
  longDescription:
    "Third tracks your daily life balance across three core spheres (Health, Mind, and Career) using recurring tasks, a unified Balance Score, and rich analytics. Rule-based insights, weekly reviews, streak tracking, and a home screen widget help you see where life needs attention. Everything stays private on your device.",
  highlights: [
    "Geometric Balance Score across three life spheres",
    "Recurring tasks with reflection on missed days",
    "Analytics dashboard with period charts",
    "Automated weekly review summaries",
    "Streak calendar & visit tracking",
    "Home screen widget · EN, DE & RU",
  ],
  screenshotCaptions: [
    "Home: balance score & daily tasks",
    "Analytics: daily report & metrics",
    "Trends: sphere insights & balance chart",
  ],
};

const sip: Translations["projects"]["items"]["sip"] = {
  description: "Real-time caffeine tracking with sleep impact forecasts.",
  longDescription:
    "Sip goes beyond cup counting. It models active caffeine in your body using half-life decay, projects sleep readiness at bedtime, and recommends a personal daily target from your health profile. A morphing caffeine blob, neural-tinted backgrounds, and 15 premium palettes make wellness tracking feel alive.",
  highlights: [
    "Live active caffeine level with minute-by-minute decay",
    "Sleep readiness score & bedtime impact projection",
    "Personal caffeine profile from EFSA-based guidelines",
    "Large drink catalog with custom presets",
    "Morphing blob UI with neural background effects",
    "Fully offline & private, no account required",
  ],
  screenshotCaptions: [
    "Today: live active caffeine blob",
    "Stats: decay curve & daily consumption",
    "Drink catalog: log any beverage",
    "Personal caffeine profile & sleep settings",
  ],
};

const flowodoro: Translations["projects"]["items"]["flowodoro"] = {
  description: "A minimal Pomodoro timer with ambient neural visuals.",
  longDescription:
    "Flowodoro pairs the classic Focus / Break cycle with a drifting starfield background, immersive hyper-focus mode, and timestamp-based timers that survive app restarts. Track streaks on a calendar, schedule study plans, and categorize sessions by folder, all with sound, haptics, and 15 color palettes.",
  highlights: [
    "Focus, short break & long break with auto-advance",
    "Neural starfield background that shifts by phase",
    "Immersive mode hides chrome while timer runs",
    "Streak calendar with milestone celebrations",
    "Study plan scheduler linked to focus folders",
    "Background timer with local notifications",
  ],
  screenshotCaptions: [
    "Focus timer: neural starfield UI",
    "Focus stats: pomodoros & time by folder",
    "Study plans: daily tasks & pomodoros",
  ],
};

const flipToFocus: Translations["projects"]["items"]["flip-to-focus"] = {
  description: "Digital detox controlled by a single phone flip.",
  longDescription:
    "Flip to Focus replaces tap-heavy timers with a physical gesture: place your phone face-down to start your session. Lift it mid-session and you get 15 seconds to return or the session fails. Track Spark streaks, daily goals, eight achievement milestones, and let the screen dim automatically to save battery while you stay present.",
  highlights: [
    "Accelerometer-driven flip-to-start sessions",
    "Anti-peek grace period with fog overlay warning",
    "Duolingo-style Spark daily streak calendar",
    "Configurable daily & weekly focus goals",
    "8 time-based achievement milestones",
    "Wakelock & screen dimming for long sessions",
  ],
  screenshotCaptions: [],
};

const autohaus: Translations["projects"]["items"]["autohaus"] = {
  description: "A cinematic luxury car dealership landing page in Munich.",
  longDescription:
    "Autohaus is a premium static website for an exclusive Munich dealership. Dark luxury aesthetics, gold accents, parallax hero imagery, smooth Lenis scrolling, animated stats, a brand marquee, curated vehicle inventory cards, and a contact booking form — all built with semantic HTML and Tailwind CSS, fully responsive from mobile to desktop.",
  highlights: [
    "Cinematic hero with parallax layers & animated counters",
    "Smooth Lenis scroll & scroll-triggered reveal animations",
    "Premium inventory cards for Porsche, AMG, BMW M & more",
    "Feature section with hover-reveal imagery",
    "Contact form with location & opening hours",
    "Fully responsive · German copy · GitHub Pages deploy",
  ],
  screenshotCaptions: [
    "Homepage overview",
    "Hero: performance & luxury headline",
    "Philosophy: curated premium experience",
    "Showroom inventory cards",
    "Contact & appointment booking",
  ],
};

export const en: Translations = {
  meta: {
    title: "Nikita Lukin · Developer & Memory Athlete",
    description:
      "Portfolio of Nikita Lukin, web and mobile developer building websites, Flutter apps, and AI-enhanced digital products.",
  },
  site: {
    role: "Web & Mobile Developer",
    tagline: "Websites, mobile apps, and AI-enhanced digital products",
  },
  nav: {
    about: "About",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    label: "Portfolio",
    viewWork: "View my work",
    contactMe: "Contact me",
    scrollToAbout: "Scroll to about",
  },
  about: {
    label: "About",
    title: "A bit about me",
    intro:
      "I'm Nikita. I build websites and mobile applications across a wide range of projects: portfolio sites, landing pages, business tools, and custom products for clients and employers.",
    experience:
      "I mostly work with Flutter & Dart for cross-platform apps, and TypeScript, React, and Next.js for the web, the same stack this site is built on. I integrate AI into my projects to ship smarter features and move faster from idea to launch. Available for freelance work; happy to communicate in English, German, or Ukrainian.",
    techStack: "Tech stack",
  },
  projects: {
    label: "Work",
    title: "Selected projects",
    intro:
      "Flutter apps and websites I designed and built — from memory training and life balance to luxury landing pages and focus timers. Each project is crafted with attention to detail.",
    items: {
      mnemonik,
      "zero-draft": zeroDraft,
      third,
      sip,
      flowodoro,
      "flip-to-focus": flipToFocus,
      autohaus,
    },
  },
  projectPage: {
    back: "Back to projects",
    keyFeatures: "Key features",
    techStack: "Tech stack",
    appPreview: "App preview",
    sitePreview: "Site preview",
    visitLiveSite: "Visit live site",
    notFound: "Project not found",
    types: {
      mobile: "Mobile",
      web: "Web",
      "cross-platform": "Cross-platform",
    },
  },
  contact: {
    label: "Contact",
    title: "Let's work together",
    description:
      "Have a project in mind or just want to say hi? Reach out via email, Telegram, or Instagram.",
    email: "Email",
    telegram: "Telegram",
    instagram: "Instagram",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js & Tailwind CSS",
  },
  settings: {
    title: "Settings",
    close: "Close settings",
    open: "Site settings",
    mode: "Mode",
    theme: "Theme",
    language: "Language",
    dark: "Dark",
    light: "Light",
    themes: {
      purple: "Purple",
      red: "Red",
      blue: "Blue",
      green: "Green",
    },
    languages: {
      en: "English",
      de: "Deutsch",
      uk: "Українська",
      ru: "Русский",
    },
  },
  a11y: {
    toggleMenu: "Toggle menu",
  },
};
