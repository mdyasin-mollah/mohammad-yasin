import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import MotionExperience from "@/components/motion-experience";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mohammadyasin.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Mohammad Yasin — Freelance Web Developer | NEXT IT BD", template: "%s | Mohammad Yasin" },
  description: "Mohammad Yasin builds fast, modern business websites, e-commerce stores and custom web applications. Freelance web developer and founder of NEXT IT BD in Dhaka, Bangladesh.",
  applicationName: "Mohammad Yasin Portfolio",
  keywords: ["Mohammad Yasin", "Freelance Web Developer", "Web Development Bangladesh", "NEXT IT BD", "Business Website", "E-commerce Development", "Next.js Developer"],
  authors: [{ name: "Mohammad Yasin", url: siteUrl }],
  creator: "Mohammad Yasin",
  openGraph: { type: "website", locale: "en_US", alternateLocale: ["bn_BD"], url: siteUrl, siteName: "Mohammad Yasin", title: "Mohammad Yasin — Websites that move your business forward", description: "Modern websites, e-commerce and custom web applications for growing businesses." },
  twitter: { card: "summary_large_image", title: "Mohammad Yasin — Freelance Web Developer", description: "Fast, modern websites for businesses that want to grow online." },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f7f8f6" }, { media: "(prefers-color-scheme: dark)", color: "#0b0e12" }], colorScheme: "light dark" };

const jsonLd = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "Person", "@id": siteUrl + "/#person", name: "Mohammad Yasin", url: siteUrl, email: "mailto:mohammad.yasin.dev@gmail.com", jobTitle: "Full-stack Web Developer", address: { "@type": "PostalAddress", addressLocality: "Dohar", addressRegion: "Dhaka", addressCountry: "BD" }, sameAs: ["https://github.com/mdyasin-mollah", "https://nextit-bd.web.app/", "https://saeed-it.web.app/"] },
    { "@type": "ProfessionalService", "@id": siteUrl + "/#service", name: "NEXT IT BD", url: "https://nextit-bd.web.app/", founder: { "@id": siteUrl + "/#person" }, email: "mohammad.yasin.dev@gmail.com", areaServed: ["Bangladesh", "United States", "United Kingdom", "Europe", "Australia"], serviceType: ["Custom Website Development", "Business Website Development", "E-commerce Development", "Web Application Development", "Website Maintenance", "SEO"] }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={manrope.variable + " " + spaceGrotesk.variable}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /><MotionExperience /><SmoothScroll>{children}</SmoothScroll></body></html>;
}
