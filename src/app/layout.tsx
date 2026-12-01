import type { Metadata } from "next";
import { IBM_Plex_Mono, Russo_One } from "next/font/google";
import "./globals.css";

const russo = Russo_One({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  variable: "--font-russo",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Exotic Fruit Co.",
  description: "Rare and remarkable exotic fruit from around the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${russo.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
