import type { Metadata } from "next";
// UX agent: Cormorant Garamond (editorial serif for headings) + DM Sans (warm geometric body)
// More distinctive than Playfair+Inter — won't be found on template marketplaces
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Framed Up | Expert Carpentry & Framing Sydney NSW",
  description:
    "Framed Up delivers expert framing, renovations, demolitions, decks, granny flats, and stairs across Greater Sydney. Licensed, insured, satisfaction-guaranteed. Get your free quote today.",
  keywords: [
    "carpentry Sydney",
    "framing Sydney",
    "home renovations Sydney",
    "granny flat builder Sydney",
    "deck builder Sydney",
    "demolition Sydney",
    "stairs carpenter Sydney",
    "steel beams Sydney",
    "commercial framing NSW",
    "local carpenter Sydney",
  ],
  openGraph: {
    title: "Framed Up | Expert Carpentry & Framing Sydney NSW",
    description:
      "Expert framing, renovations, demolitions, decks, granny flats, and stairs crafted with precision. Serving Greater Sydney. Get a free quote today.",
    type: "website",
    locale: "en_AU",
    url: "https://framedupcarpentry.com.au",
    images: [
      {
        url: "https://framedupcarpentry.com.au/images/504467112_9798624026921508_6207277226696541166_n.jpg",
        width: 1200,
        height: 630,
        alt: "Framed Up — Expert Carpentry & Framing Sydney",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://framedupcarpentry.com.au",
  name: "Framed Up",
  description:
    "Expert framing, renovations, demolitions, decks, granny flats, and stairs for residential and commercial projects across Greater Sydney.",
  url: "https://framedupcarpentry.com.au",
  telephone: "+61400000000",
  email: "Ali@framedupcarpentry.com.au",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  areaServed: [
    "Sydney",
    "Parramatta",
    "Inner West",
    "North Shore",
    "Western Sydney",
    "Hills District",
  ],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "14:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "100",
    bestRating: "5",
  },
  sameAs: [
    "https://www.facebook.com/framedupcarpentry",
    "https://www.instagram.com/framedupcarpentry",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
