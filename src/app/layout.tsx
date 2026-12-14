import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ZaloFloat from "@/components/ZaloFloat";
import { site, siteUrl } from "@/lib/data";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const title = `${site.name} — ${site.role}`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.legalName,
  alternateName: site.name,
  jobTitle: site.role,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/images/portrait/hero.jpg`,
  email: site.email,
  telephone: "+84383476528",
  sameAs: [site.facebook, site.tiktok],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thành phố Hồ Chí Minh",
    addressCountry: "VN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Tự do (Freelance)",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "MC Huy Thịnh",
    "MC sự kiện",
    "MC truyền hình",
    "Host Livestream",
    "Voice Talent",
    "Lồng tiếng quảng cáo",
    "Đào tạo livestream bán hàng",
    "MC song ngữ",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteUrl,
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ZaloFloat />
      </body>
    </html>
  );
}
