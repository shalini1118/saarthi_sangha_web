import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { FloatingPhoneButton } from "@/components/sections/FloatingPhoneButton";

// import { ThemeProvider } from "../components/ui/theme-provider";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saarthisangha.com"),
  // === CORE METADATA FIX: Use 'template' for dynamic titles ===
  title: {
    // The template defines how page titles are appended (e.g., "Page Title | Saarthi Sangha")
    template: "%s ",
    // This defines the title for the root page (app/page.js)
    default: "Best Online Therapy & Counseling | Best Psychologist in Delhi NCR | Saarthi Sangha",
  },
  // ==============================================================
  description:"Experience premier online therapy, counselling, and mental health services at Saarthi Sangha. Connect with the best psychologists in Delhi NCR for personalized sessions, free assessments, and AI-powered support anytime, from any device",
  keywords: [
    "online therapy", "online counselling"," online mental health services", "best psychologists in Delhi NCR", "anxiety test","depression test", "well-being test", "AI mental health support"," mentorship circles"
  ],
  alternates: {
    canonical: "https://saarthisangha.com/"
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  authors: [
    {
      name: "The Saarthi Sangha Team (Ravindra Kumar)",
      url: "https://saarthisangha.com",
    },
  ],
  creator: "Saarthi Sangha",
  publisher: "Tecraki Technology Solutions Pvt Ltd",

  // === Open Graph (for Facebook, LinkedIn, etc.) ===
  openGraph: {
    title:
      "Best Online Therapy & Counseling | Best Psychologist in Delhi NCR",
    description:
      "Experience premier online therapy, counselling, and mental health services at Saarthi Sangha. Connect with the best psychologists in Delhi NCR for personalized sessions, free assessments, and AI-powered support anytime, from any device",
    url: "https://saarthisangha.com",
    siteName: "Saarthi Sangha",
    images: [
      {
        url: "/og-image.png",
        height: 630,
        alt: "Saarthi Sangha - A calming illustration of a person finding clarity.",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  // === Twitter Card ===
  twitter: {
    card: "summary_large_image",
    title:
      "Saarthi Sangha | Best Psychologists & Expert Therapy | Your Trusted Companion in Mental Wellness",
    description:
      "Find clarity and support with our confidential mental health tools and professional network.",
    images: ["https://saarthisangha.com/og-image.png"], // Use the absolute URL for Twitter
    creator: "@YourTwitterHandle", // Replace with your actual Twitter handle
  },
  // === Icons ===
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <meta
        name="google-site-verification"
        content="klh4UgyAUwiErcJYzJZ-elKN3vm_E5tzfzLc-Uzh2dc"
      />
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        > */}
        {children}
        <FloatingPhoneButton />
        {/* </ThemeProvider> */}
      </body>

      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-FSF54T2618"
      ></Script>
      <Script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FSF54T2618');
            `,
        }}
      />
      <Script
        type="application/ld+json"
        id="structured-data"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Saarthi Sangha",
            url: "https://www.saarthisangha.com",
            logo: "https://www.saarthisangha.com/logo.png",
            email: "contact@saarthisangha.com",
            telephone: "+91 84489 90696",
            sameAs: [
              "https://www.instagram.com/saarthisangha",
              "https://www.linkedin.com/company/saarthisangha",
              "https://www.facebook.com/saarthisangha",
            ],
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Saarthi Sangha",
            url: "https://www.saarthisangha.com/",
            potentialAction: {
              "@type": "SearchAction",
              target:
                "https://www.saarthisangha.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
    </html>
  );
}
