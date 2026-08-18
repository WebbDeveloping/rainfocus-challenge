import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import AppShell from "@/components/AppShell/AppShell";
import "@/styles/globals.scss";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: "700",
  variable: "--font-h5",
});

export const metadata: Metadata = {
  title: "RainFocus Summit",
  description: "RainFocus UI challenge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${openSans.variable} ${inter.className}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
