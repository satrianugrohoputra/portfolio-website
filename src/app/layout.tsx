import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ChatBotWidget from "@/components/ChatBotWidget";

// ── Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Satria Nugroho Putra — Software Engineer",
    template: "%s | Satria Nugroho Putra",
  },
  description:
    "Full-stack engineer & AI/ML practitioner building intelligent systems at scale. Explore my projects, open-source work, and technical writing.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI/ML",
    "Data Science",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Satria Nugroho Putra" }],
  creator: "Satria Nugroho Putra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://satria.dev",
    siteName: "Satria Nugroho Putra",
    title: "Satria Nugroho Putra — Software Engineer",
    description:
      "Full-stack engineer & AI/ML practitioner building intelligent systems at scale.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Satria Nugroho Putra — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satria Nugroho Putra — Software Engineer",
    description: "Full-stack engineer & AI/ML practitioner.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1117",
  width: "device-width",
  initialScale: 1,
};

// ── Root Layout ───────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="relative antialiased">
        {/* Ambient background glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          {/* Top-left violet glow */}
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px]" />
          {/* Top-right brand glow */}
          <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[100px]" />
          {/* Bottom center glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-brand-600/5 blur-[120px]" />
        </div>

        <Navbar transparent />

        <main className="min-h-screen pt-16">{children}</main>

        <ChatBotWidget />

        <footer className="border-t border-surface-border mt-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-surface-muted">
              © {new Date().getFullYear()} Satria Nugroho Putra. Built with Next.js & ❤️
            </p>
            <div className="flex items-center gap-4 text-sm text-surface-muted">
              <a
                href="https://github.com/satrianugrohoputra"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a href="mailto:hello@satria.dev" className="hover:text-white transition-colors">
                Email
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
