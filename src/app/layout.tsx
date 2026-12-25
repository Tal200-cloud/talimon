import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const title = "Mwakesi Osimel Talimon | Software Engineer";
const description =
  "Portfolio of Talimon Mwakesi, a Software Engineer & Accountant specializing in Odoo, Python, Full-Stack Web Development, and Financial Systems in Nairobi, Kenya.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Mwakesi Osimel Talimon" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_KE",
  },
};

// Runs before first paint: applies the saved theme (dark by default) so the
// page never flashes the wrong palette, and marks the document as
// script-enabled so scroll-reveal styles can safely hide content.
const themeScript = `(function(){var d=document.documentElement,t='dark';try{var s=localStorage.getItem('theme');if(s==='light'||s==='dark')t=s;}catch(e){}d.setAttribute('data-theme',t);d.setAttribute('data-js','');})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
