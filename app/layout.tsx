import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXTGEN STUDIO",
  description: "AI-powered Video, Image, Music & Prompt Generation Studio",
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
