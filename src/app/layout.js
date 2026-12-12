import { Geist, Geist_Mono } from "next/font/google";
import ScrollRevealObserver from "@/components/scroll-reveal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Husni Ulyaa Khanifah | Personal Portfolio",
  description:
    "Portfolio of an Informatics student exploring software development, UI/UX, and artificial intelligence.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <ScrollRevealObserver />
      </body>
    </html>
  );
}
