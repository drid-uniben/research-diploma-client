import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Research Course Diploma",
  description:
    "Explore the comprehensive Research Diploma course offered by the Directorate of Research Innovation and Development (DRID) at the University of Benin. Elevate your research skills with our in-depth curriculum.",
  keywords: [
    "research course",
    "research diploma",
    "DRID",
    "Directorate of Research Innovation and Development",
    "University of Benin",
    "UNIBEN",
    "research training",
    "academic research",
  ],
  openGraph: {
    title: "About the DRID Research Diploma Course",
    description:
      "Learn more about the comprehensive Research Diploma course from DRID, University of Benin. Enhance your research and innovation skills.",
    url: "https://course.drid-uniben.org/about-course", // Replace with your actual URL
    siteName: "DRID Research Diploma LMS",
    images: [
      {
        url: "https://course.drid-uniben.org/about-hero.jpg", // Using about-hero.jpg as a relevant image
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function AboutCourseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
