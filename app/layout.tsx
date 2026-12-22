import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aklilu Abera | Full-Stack Developer & AI Automation",
  description:
    "Personal portfolio of Aklilu Abera, a Full-Stack Developer specializing in Next.js, ASP.NET Core, C#, Python, and AI automation.",
  keywords:
    "Aklilu Abera, Full-Stack Developer, Next.js, ASP.NET Core, C#, Python, AI Automation, Ethiopia",
  authors: [{ name: "Aklilu Abera" }],
  openGraph: {
    title: "Aklilu Abera | Full-Stack Developer & AI Automation",
    description:
      "Full-Stack Developer building web applications, AI-powered solutions, and automation workflows.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#060910",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
