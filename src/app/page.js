import HeroSection from '@/components/home/HeroSection';
import AboutIntroSection from '@/components/home/AboutIntroSection';
import ServicesSection from '@/components/home/ServicesSection';
import HoroscopeSection from '@/components/home/HoroscopeSection';
import PanchangSection from '@/components/home/PanchangSection';
import YouTubeShortsSection from '@/components/home/YouTubeShortsSection';
import BlogSection from '@/components/home/BlogSection';
import FAQSection from '@/components/home/FAQSection';
import { siteConfig } from '@/config/site';

export const metadata = {
  title: { absolute: `${siteConfig.businessName} — ${siteConfig.practitionerName} | Vedic Astrology & Spiritual Consultation` },
  description: siteConfig.description,
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.businessName,
  url: siteConfig.baseUrl,
  logo: new URL('/astroacharya_golden_logo.png', siteConfig.baseUrl).href,
  sameAs: Object.values(siteConfig.social).filter(Boolean),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }}
      />
      <HeroSection />
      <AboutIntroSection />
      <ServicesSection limit={5} showCTA={false} saffronBackground compact />
      <HoroscopeSection />
      <PanchangSection />
      <YouTubeShortsSection />
      <BlogSection limit={3} showCTA />
      <FAQSection />
    </>
  );
}
