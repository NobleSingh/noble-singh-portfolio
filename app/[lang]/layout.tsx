import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import SmoothScroll from "@/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { LanguageProvider } from "@/providers/language-provider";
import ThemeSwitcher from "@/components/widgets/theme-switcher";
import { isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getDictionary, getContents, getSharedData } from "@/lib/loaders";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Noble Singh — Software Engineer",
  description:
    "Portfolio of Noble Singh, Software Engineer & Computer Engineering graduate (9.20 CGPA, 3rd University Rank at GNDU) specializing in AI/ML, predictive analytics, Python, and modern web systems.",
  keywords: [
    "Noble Singh",
    "Software Engineer",
    "AI ML Engineer",
    "Machine Learning",
    "Python Developer",
    "Next.js Portfolio",
    "Clin Nutri AI",
    "GNDU Amritsar",
  ],
  authors: [{ name: "Noble Singh", url: "https://www.linkedin.com/in/noble-singh-6248aa295" }],
  openGraph: {
    title: "Noble Singh — Software Engineer",
    description:
      "Software Engineer specializing in AI/ML, predictive analytics, and modular software systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noble Singh — Software Engineer",
    description:
      "Software Engineer specializing in AI/ML, predictive analytics, and modular software systems.",
  },
};

export function generateStaticParams() {
  return [{ lang: 'en' }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const [dictionary, contents, shared] = await Promise.all([
    getDictionary(lang),
    getContents(lang),
    getSharedData(),
  ]);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${inter.variable} ${syne.variable} font-sans bg-background text-foreground antialiased`}>
        <LanguageProvider lang={lang} dictionary={dictionary} contents={contents} shared={shared}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
          >
            <SmoothScroll>
              {children}
            </SmoothScroll>
            <div className="fixed bottom-5 right-5 z-40">
              <ThemeSwitcher />
            </div>
          </ThemeProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
