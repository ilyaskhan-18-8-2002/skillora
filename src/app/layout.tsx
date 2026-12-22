
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Skillora | Learn. Create. Grow.",
    template: "%s | Skillora",
  },
  description:
    "Discover expert-led courses, develop practical skills and build your future with Skillora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
