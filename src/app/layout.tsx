import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nikita Lukin · Web & Mobile Developer",
  description:
    "Portfolio of Nikita Lukin, web and mobile developer building websites, Flutter apps, and AI-enhanced digital products.",
  openGraph: {
    title: "Nikita Lukin · Web & Mobile Developer",
    description:
      "Portfolio of Nikita Lukin, web and mobile developer building websites, Flutter apps, and AI-enhanced digital products.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="portfolio-settings";var s=JSON.parse(localStorage.getItem(k)||"{}");var r=document.documentElement;var t={purple:["#a78bfa","#7c3aed"],red:["#f87171","#dc2626"],blue:["#60a5fa","#2563eb"],green:["#4ade80","#16a34a"]};if(s.mode==="light")r.classList.add("light");if(s.locale==="de"||s.locale==="uk")r.lang=s.locale;var c=t[s.accent]||t.purple;r.style.setProperty("--color-accent",c[0]);r.style.setProperty("--color-accent-soft",c[1]);}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
