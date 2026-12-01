import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exotic Fruit Co.",
  description: "Rare and remarkable exotic fruit from around the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
