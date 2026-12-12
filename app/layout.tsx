import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Three fonts: headings, body text, and code-style text (terminal only)
const heading = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://inushaanujith.me"),
  title: "Inusha Anujith — Full-Stack Software Engineer",
  description:
    "Portfolio of Inusha Anujith: full-stack software engineer, IT & Management undergraduate at the University of Moratuwa, Blender 3D artist and Power BI dashboard builder.",
  openGraph: {
    title: "Inusha Anujith — Full-Stack Software Engineer",
    description: "Full-stack web apps, secure APIs, 3D design and data dashboards.",
    images: ["/me.png"],
  },
};

export const viewport: Viewport = { themeColor: "#03060f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
              <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}