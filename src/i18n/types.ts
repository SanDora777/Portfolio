export type Locale = "ru" | "uk" | "de" | "en";

export interface ProjectTranslation {
  description: string;
  longDescription: string;
  highlights: string[];
  screenshotCaptions: string[];
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  site: {
    role: string;
    tagline: string;
  };
  nav: {
    about: string;
    projects: string;
    contact: string;
  };
  hero: {
    label: string;
    viewWork: string;
    contactMe: string;
    scrollToAbout: string;
  };
  about: {
    label: string;
    title: string;
    intro: string;
    experience: string;
    techStack: string;
  };
  projects: {
    label: string;
    title: string;
    intro: string;
    items: Record<string, ProjectTranslation>;
  };
  projectPage: {
    back: string;
    keyFeatures: string;
    techStack: string;
    appPreview: string;
    sitePreview: string;
    visitLiveSite: string;
    notFound: string;
    types: {
      mobile: string;
      web: string;
      "cross-platform": string;
    };
  };
  contact: {
    label: string;
    title: string;
    description: string;
    email: string;
    telegram: string;
    instagram: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
  settings: {
    title: string;
    close: string;
    open: string;
    mode: string;
    theme: string;
    language: string;
    dark: string;
    light: string;
    themes: {
      purple: string;
      red: string;
      blue: string;
      green: string;
    };
    languages: {
      en: string;
      de: string;
      uk: string;
      ru: string;
    };
  };
  a11y: {
    toggleMenu: string;
  };
}
