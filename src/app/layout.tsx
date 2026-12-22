import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
      <body className="min-h-screen overflow-x-clip bg-[var(--bg)] font-sans text-[var(--text-primary)] antialiased selection:bg-[#22D3EE]/25 selection:text-[#F4F4F5]">
        {children}
      </body>
    </html>
  );
}
