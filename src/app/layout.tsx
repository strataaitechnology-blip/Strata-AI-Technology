import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Sora } from "next/font/google";
import { MotionProvider } from "@/components/animations/motion-provider";
import { ChatWidget } from "@/components/chat/chat-widget";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { ogImageUrl, productionSiteUrl, siteConfig } from "@/config/site";
import { organizationJsonLd, serializeJsonLd, websiteJsonLd } from "@/lib/structured-data";
import "./globals.css";

// Sora gives headings an engineered, geometric voice; Instrument Sans keeps
// long-form text calm and readable. Both are self-hosted by next/font.
const heading = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(productionSiteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: productionSiteUrl }],
  creator: siteConfig.name,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: productionSiteUrl },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: productionSiteUrl,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: siteConfig.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImageUrl],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.language} suppressHydrationWarning className={`${heading.variable} ${body.variable}`}>
      <head>
        <script
          id="force-light-mode"
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.remove('dark');localStorage.removeItem('strata-theme');localStorage.setItem('strata-theme','light');}catch(e){}`,
          }}
        />
        {process.env.NODE_ENV !== "production" ? (
          <script
            id="strip-cursor-refs"
            dangerouslySetInnerHTML={{
              __html: `(function(){var n='data-cursor-ref';function c(e){if(e&&e.removeAttribute&&e.hasAttribute&&e.hasAttribute(n))e.removeAttribute(n)}var o=new MutationObserver(function(rs){for(var i=0;i<rs.length;i++){var r=rs[i];if(r.type==='attributes'&&r.attributeName===n)c(r.target);for(var j=0;j<r.addedNodes.length;j++){var el=r.addedNodes[j];if(!el||el.nodeType!==1)continue;c(el);if(el.querySelectorAll)el.querySelectorAll('['+n+']').forEach(c)}}});o.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:[n]});addEventListener('DOMContentLoaded',function(){setTimeout(function(){o.disconnect()},2500)});})();`,
            }}
          />
        ) : null}
      </head>
      <body className="min-h-dvh antialiased bg-background text-foreground" suppressHydrationWarning>
        <ThemeProvider>
          <MotionProvider>
            <a
              href="#main-content"
              className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground shadow-lg transition-transform focus:translate-y-0"
            >
              Skip to main content
            </a>
            <Navbar />
            <main id="main-content" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <ChatWidget />
          </MotionProvider>
        </ThemeProvider>

        <script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd()) }}
        />
        <script
          id="website-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd()) }}
        />
      </body>
    </html>
  );
}
