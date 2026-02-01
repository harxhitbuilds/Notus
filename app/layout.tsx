import type { Metadata } from "next";
import { Inter } from "next/font/google";

import ThemeProvider from "@/providers/theme-provider";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Notus: Build and Manage AI-Driven Agentic Workflows",
  description:
    "Notus is an platform where you can build and magage your ai driven agentic workflows",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <body
          className={`${inter.variable} bg-background text-foreground antialiased`}
        >
          {children}
        </body>
      </ThemeProvider>
    </html>
  );
}
