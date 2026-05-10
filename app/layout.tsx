import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Samiul Sakib — I code. I compose. I create.",
  description:
    "Personal universe of Samiul Sakib. Full-Stack Engineer, AI/ML developer, musician, and filmmaker.",
  keywords: ["Samiul Sakib", "portfolio", "developer", "AI", "ML", "music", "film"],
  authors: [{ name: "Samiul Sakib" }],
  openGraph: {
    title: "Samiul Sakib — I code. I compose. I create.",
    description: "Full-Stack Engineer · AI/ML · Musician · Filmmaker",
    url: "https://samiulsakib.com",
    siteName: "Samiul Sakib",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${firaCode.variable}`}>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}