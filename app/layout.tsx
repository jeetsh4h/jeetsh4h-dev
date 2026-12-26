import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Atkinson_Hyperlegible_Mono, Crafty_Girls } from "next/font/google";
import Footer from "@/components/footer";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ABOUT } from "@/lib/content/about";
import { SEO } from "@/lib/content/seo";
import { sharing } from "@/lib/sharing";

const atkinson = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const craftyGirls = Crafty_Girls({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },
  title: SEO.title,
  description: SEO.description,
  metadataBase: new URL(SEO.url),
  authors: [{ name: "Jeet Shah", url: SEO.url }],
  creator: "Jeet Shah",
  publisher: "Jeet Shah",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: sharing({
    // The picture already says the rest.
    title: ABOUT.name,
    description: SEO.shareDescription,
    url: "/",
  }),
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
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
    >
      <body
        className={`${atkinson.variable} ${craftyGirls.variable} antialiased bg-background text-foreground selection:bg-accent-readable selection:text-accent-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded focus:border focus:border-border focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:text-foreground"
        >
          Skip to main content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <div className="flex min-h-dvh flex-col">
              <div className="flex flex-1 flex-col">{children}</div>
              <Footer className="mt-16" />
            </div>
          </TooltipProvider>
        </ThemeProvider>
        {process.env.VERCEL_PROJECT_ID && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
