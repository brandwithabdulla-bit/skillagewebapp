import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0D121E" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://erp.skillage.in"),
  title: {
    default: "Skillage ERP | Enterprise Educational Management Platform",
    template: "%s | Skillage ERP",
  },
  description:
    "A modern SaaS Educational ERP + LMS designed for multiple institutions — featuring student management, faculty, academic structure, homework, attendance, fees, reports, and AI-ready architecture.",
  keywords: [
    "ERP", "LMS", "Learning Management System", "School ERP",
    "Educational Software", "Multi-tenant SaaS", "Skillage",
    "Student Management", "Faculty Management", "Academic ERP", "EdTech",
  ],
  authors: [{ name: "Skillage Edu Venture LLP", url: "https://skillage.in" }],
  creator: "Skillage Edu Venture LLP",
  publisher: "Skillage Edu Venture LLP",
  robots: { index: false, follow: false }, // Private SaaS — no public indexing
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://erp.skillage.in",
    title: "Skillage ERP | Enterprise Educational Management Platform",
    description: "A premium, production-ready SaaS Educational ERP for schools and universities.",
    siteName: "Skillage ERP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
