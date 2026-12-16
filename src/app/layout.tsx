import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Neuros Lite – Figma to Next.js demo",
  description: "Demo: Neuros Lite Figma design (by Khoa (JAK), CC BY 4.0) converted to Next.js, Tailwind and TypeScript.",
  metadataBase: new URL("https://neuros-lite-demo.vercel.app"),
  openGraph: {
    title: "Neuros Lite – Figma to Next.js demo",
    description: "A Figma Community landing page rebuilt as a responsive Next.js site with light and dark themes.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint so dark mode doesn't flash white */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.theme==="dark"||(!localStorage.theme&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
