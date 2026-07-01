export interface ProjectScreenshot {
  src: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  tags: string[];
  year: string;
  type: "mobile" | "web" | "cross-platform";
  icon?: string;
  coverImage?: string;
  screenshots?: ProjectScreenshot[];
  link?: string;
  featured: boolean;
  color: string;
  gradientFrom: string;
  gradientTo: string;
}

export const siteConfig = {
  name: "Nikita Lukin",
  email: "nikitalukin799@gmail.com",
  telegram: "https://t.me/sandora778",
  instagram: "https://instagram.com/nikita_lukin07",
};

export const skills = [
  "Dart",
  "Flutter",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "AI Integration",
  "Responsive Design",
];

export const projects: Project[] = [
  {
    id: "mnemonik",
    title: "Mnemonik",
    subtitle: "Neural Hack",
    tags: ["Flutter", "Firebase", "Dart", "Firestore"],
    year: "2025",
    type: "cross-platform",
    featured: true,
    color: "#5EEAD4",
    gradientFrom: "#0d3d38",
    gradientTo: "#5EEAD4",
    coverImage: "/projects/mnemonik/screen-main.png",
    screenshots: [
      { src: "/projects/mnemonik/screen-main.png" },
      { src: "/projects/mnemonik/screen-training.png" },
      { src: "/projects/mnemonik/screen-academy.png" },
      { src: "/projects/mnemonik/screen-leaderboard.png" },
    ],
  },
  {
    id: "zero-draft",
    title: "Zero Draft",
    tags: ["Flutter", "Hive", "Dart", "Offline-first"],
    year: "2025",
    type: "cross-platform",
    featured: true,
    color: "#00D4FF",
    gradientFrom: "#0a2a33",
    gradientTo: "#00D4FF",
    coverImage: "/projects/zero-draft/screen-main.png",
    screenshots: [
      { src: "/projects/zero-draft/screen-main.png" },
      { src: "/projects/zero-draft/screen-sprint.png" },
      { src: "/projects/zero-draft/screen-method.png" },
    ],
  },
  {
    id: "third",
    title: "Third",
    subtitle: "Life Balance",
    tags: ["Flutter", "Riverpod", "Hive", "fl_chart"],
    year: "2025",
    type: "mobile",
    featured: true,
    color: "#7DB7FF",
    gradientFrom: "#1a2840",
    gradientTo: "#7DB7FF",
    coverImage: "/projects/third/screen-main.png",
    screenshots: [
      { src: "/projects/third/screen-main.png" },
      { src: "/projects/third/screen-analytics.png" },
      { src: "/projects/third/screen-chart.png" },
    ],
  },
  {
    id: "sip",
    title: "Sip",
    subtitle: "Coffee Balance",
    tags: ["Flutter", "Riverpod", "Hive", "fl_chart"],
    year: "2025",
    type: "mobile",
    featured: false,
    color: "#F6B73C",
    gradientFrom: "#3d2e10",
    gradientTo: "#F6B73C",
    coverImage: "/projects/sip/screen-main.png",
    screenshots: [
      { src: "/projects/sip/screen-main.png" },
      { src: "/projects/sip/screen-stats.png" },
      { src: "/projects/sip/screen-add-drink.png" },
      { src: "/projects/sip/screen-profile.png" },
    ],
  },
  {
    id: "flowodoro",
    title: "Flowodoro",
    tags: ["Flutter", "Provider", "Notifications", "Dart"],
    year: "2025",
    type: "cross-platform",
    featured: false,
    color: "#5FD3B3",
    gradientFrom: "#0f2e28",
    gradientTo: "#5FD3B3",
    coverImage: "/projects/flowodoro/screen-main.png",
    screenshots: [
      { src: "/projects/flowodoro/screen-main.png" },
      { src: "/projects/flowodoro/screen-stats.png" },
      { src: "/projects/flowodoro/screen-plans.png" },
    ],
  },
  {
    id: "flip-to-focus",
    title: "Flip to Focus",
    tags: ["Flutter", "Sensors", "Dart", "Haptics"],
    year: "2025",
    type: "mobile",
    featured: false,
    color: "#49B8FF",
    gradientFrom: "#0f2840",
    gradientTo: "#49B8FF",
  },
  {
    id: "autohaus",
    title: "Autohaus",
    subtitle: "Performance & Luxus",
    tags: ["HTML", "Tailwind CSS", "Lenis", "Responsive"],
    year: "2026",
    type: "web",
    featured: true,
    color: "#C9A962",
    gradientFrom: "#1a1408",
    gradientTo: "#C9A962",
    link: "https://sandora777.github.io/Carsweb/",
    coverImage: "/projects/autohaus/screen-main.png",
    screenshots: [
      { src: "/projects/autohaus/screen-main.png" },
      { src: "/projects/autohaus/screen-hero.png" },
      { src: "/projects/autohaus/screen-features.png" },
      { src: "/projects/autohaus/screen-inventory.png" },
      { src: "/projects/autohaus/screen-contact.png" },
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
