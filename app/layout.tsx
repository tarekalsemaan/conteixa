import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://conteixa.com"),

  title: {
    default: "Conteixa | AI Content Studio",
    template: "%s | Conteixa",
  },

  description:
    "Create professional social media posts, captions, hashtags, and marketing content in seconds with AI.",

  keywords: [
    "AI",
    "Social Media",
    "Content Generator",
    "Marketing",
    "Instagram",
    "Facebook",
    "LinkedIn",
    "X",
    "Hashtags",
    "Conteixa",
  ],

  applicationName: "Conteixa",

  authors: [
    {
      name: "Conteixa",
    },
  ],

  creator: "Conteixa",

  publisher: "Conteixa",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Conteixa | AI Content Studio",

    description:
      "Generate social media posts, captions, hashtags and marketing ideas with AI.",

    url: "https://conteixa.com",

    siteName: "Conteixa",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Conteixa | AI Content Studio",

    description:
      "Generate professional social media content with AI.",

    creator: "@conteixa",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}