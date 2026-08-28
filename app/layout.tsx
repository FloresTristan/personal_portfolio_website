import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/top_bar";

export const metadata: Metadata = {
  title: "Michael Flores",
  description: "Personal Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="luxury">
      <body
        className={`antialiased`}
      >
        <TopBar/>
        {children}
      </body>
    </html>
  );
}
