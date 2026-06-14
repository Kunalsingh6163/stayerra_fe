import type { Metadata } from "next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stayerra",
  description: "Find the right room, PG, hostel, or flat with Stayerra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full bg-app text-app">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
