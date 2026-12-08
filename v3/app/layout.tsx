import type { Metadata } from "next"
import "@fontsource-variable/inter"
import "@fontsource-variable/newsreader"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import IntroAnimation from "@/components/IntroAnimation"
import Header from "@/components/header"
import Footer from "@/components/footer"

const description = "Qetsia Nkulu. Software engineer. Writing, projects, and photography."

export const metadata: Metadata = {
  metadataBase: new URL("https://qetsia.com"),
  title: { default: "Qetsia Nkulu", template: "%s · Qetsia Nkulu" },
  description,
  icons: {
    icon: [
      { url: "/images/favicon.ico", sizes: "any" },
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Qetsia Nkulu",
    description,
    url: "https://qetsia.com",
    siteName: "Qetsia Nkulu",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Qetsia Nkulu" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qetsia Nkulu",
    description,
    images: ["/images/og-image.png"],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-fg">
        {/* storageKey: renamed so every browser forgets old theme choices once and starts in dark. */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="qn-theme"
          disableTransitionOnChange
        >
          <IntroAnimation>
            <div className="mx-auto flex min-h-screen max-w-site flex-col px-6">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </IntroAnimation>
        </ThemeProvider>
      </body>
    </html>
  )
}
