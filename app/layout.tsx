import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PopChoice - Find Your Perfect Movie",
  description: "Discover personalized movie recommendations based on your preferences and mood",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
