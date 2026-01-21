import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Pricing and Plans",
  description:
    "Find the right plan for the DRID Research Diploma course. Compare our Basic and Premium plans to see features like tutor support, certification, and transcripts.",
  keywords: [
    "research course pricing",
    "research diploma cost",
    "DRID course fees",
    "University of Benin research course",
    "course plans",
    "tuition",
    "Basic plan",
    "Premium plan",
    "online course fees",
  ],
  openGraph: {
    title: "DRID Research Diploma Course Pricing",
    description:
      "Compare Basic and Premium plans for the DRID Research Diploma. Get details on features, pricing, and what's included.",
    url: "https://course.drid-uniben.org/pricing", // Replace with your actual URL
    siteName: "DRID Research Diploma LMS",
    images: [
      {
        url: "https://course.drid-uniben.org/footer.png", // Using footer.png as a generic image for now
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function PricingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}