import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Huzaifa | Software Engineering Student & Community Leader",
  description:
    "Portfolio of Muhammad Huzaifa — Software Engineering undergraduate at PAF-IAST, Co-Lead GDGoC, Vice President PAF-IAST Welfare Society, and project management enthusiast based in Haripur, Pakistan.",
  keywords: [
    "Muhammad Huzaifa",
    "Software Engineering",
    "PAF-IAST",
    "GDGoC",
    "Haripur",
    "Project Management",
    "Portfolio",
  ],
  openGraph: {
    title: "Muhammad Huzaifa | Software Engineering Student & Community Leader",
    description:
      "Software Engineering undergraduate passionate about building technology-driven solutions, managing impactful projects, and creating meaningful change.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#050505] font-sans text-slate-100 antialiased selection:bg-[#00F0FF]/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
