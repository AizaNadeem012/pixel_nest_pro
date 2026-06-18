import Hero from "@/components/Hero";
import { 
  AboutSection, 
  ServicesSection, 
  PortfolioSection, 
  WhyChooseSection, 
  TestimonialsSection, 
  BlogSection, 
  CTABanner,
  StatsSection,
  TechStackSection,
  PricingTeaserSection,
  AwardsSection,
  ImageScrollerSection
} from "@/components/Sections";

import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Pixel Nest - Premium IT Services & Digital Transformation",
  description:
    "Transform your business with Pixel Nest's premium IT services. Web development, mobile apps, cloud solutions, and digital transformation expertise.",
  keywords: [
    "IT services",
    "web development",
    "digital transformation",
    "mobile apps",
    "cloud solutions",
    "UI/UX design",
  ],
  openGraph: {
    title: "Pixel Nest - Premium IT Services & Digital Transformation",
    description:
      "Transform your business with Pixel Nest's premium IT services. Web development, mobile apps, cloud solutions, and digital transformation expertise.",
    url: "https://pixelnest.studio",
    siteName: "Pixel Nest",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pixel Nest - Premium IT Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel Nest - Premium IT Services & Digital Transformation",
    description:
      "Transform your business with Pixel Nest's premium IT services. Web development, mobile apps, cloud solutions, and digital transformation expertise.",
    images: ["/og-image.jpg"],
  },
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
};

export default function HomePage() {
  return (
    <main className={syne.className}>
      {/* Unique Hero: Cinematic gradient + floating glass cards + stat counters */}
      <Hero />

      {/* Services Overview */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseSection />

      {/* Single Image Scroller (only once) */}
      <ImageScrollerSection />

      {/* Portfolio preview */}
      <PortfolioSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Awards & Recognition */}
      <AwardsSection />

      {/* Tech Stack */}
      <TechStackSection />

      {/* Stats */}
      <StatsSection />

      {/* Pricing Teaser */}
      <PricingTeaserSection />

      {/* Blog Highlights */}
      <BlogSection />

      {/* About Section */}
      <AboutSection />

      {/* Final CTA */}
      <CTABanner />
    </main>
  );
}
