import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: {
    template: "%s | DRID Research Diploma, University of Benin",
    default: "DRID Research Diploma | University of Benin",
  },
  description:
    "The official Learning Management System for the Research Diploma course by the Directorate of Research Innovation and Development (DRID), University of Benin. Join to advance your research skills.",
  keywords: [
    "DRID",
    "LMS",
    "research course",
    "research diploma",
    "University of Benin",
    "UNIBEN",
    "online learning",
    "research training",
    "academic research",
    "innovation",
  ],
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
  openGraph: {
    title: "DRID Research Diploma | University of Benin",
    description:
      "Advance your research skills with the official diploma course from DRID, University of Benin.",
    url: "https://course.drid-uniben.org",
    siteName: "DRID Research Diploma LMS",
    images: [
      {
        url: "https://course.drid-uniben.org/about-hero.jpg", // Using about-hero.jpg as a general site image
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
