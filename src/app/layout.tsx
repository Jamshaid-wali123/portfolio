import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const title = `${profile.name} | ${profile.roles[0]}`;
const description =
  "Portfolio of Muhammad Jamshaid Wali, a full stack developer in Islamabad working with React, Next.js, Node.js, Express.js and MySQL.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#060c12" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${jetbrains.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
