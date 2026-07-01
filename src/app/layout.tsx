import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prasadmankar.dev"),
  title: {
    default: "Prasad Mankar — Software Engineer | AI/ML Engineer | Mobile App Developer",
    template: "%s | Prasad Mankar",
  },
  description:
    "Prasad Mankar is a final-year B.Tech IT student and published IEEE researcher building intelligent software, AI/ML systems, and scalable mobile applications. Based in India.",
  keywords: [
    "Prasad Mankar",
    "Software Engineer",
    "AI ML Engineer",
    "Mobile App Developer",
    "Flutter Developer",
    "React Developer",
    "IEEE Researcher",
    "India",
    "Portfolio",
    "Full Stack",
  ],
  authors: [{ name: "Prasad Mankar", url: "https://prasadmankar.dev" }],
  creator: "Prasad Mankar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prasadmankar.dev",
    title: "Prasad Mankar — Software Engineer | AI/ML | Mobile Dev",
    description:
      "Building intelligent software, AI systems, and scalable applications that solve real-world problems. IEEE-published researcher. Based in India.",
    siteName: "Prasad Mankar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasad Mankar — Software Engineer | AI/ML | Mobile Dev",
    description:
      "Building intelligent software, AI systems, and scalable applications that solve real-world problems.",
    creator: "@prasadmankar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
