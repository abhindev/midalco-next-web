import { FAQ_ITEMS, PROFILE_SYSTEMS, SITE_URL } from '../lib/config';
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import Experience from '../components/three/Experience';
import HeroSection from '../components/sections/HeroSection';
import StorySection from '../components/sections/StorySection';
import IntroSection from '../components/sections/IntroSection';
import RangeSection from '../components/sections/RangeSection';
import ConfigsSection from '../components/sections/ConfigsSection';
import ProfilesSection from '../components/sections/ProfilesSection';
import WhySection from '../components/sections/WhySection';
import ProcessSection from '../components/sections/ProcessSection';
import GuidanceSection from '../components/sections/GuidanceSection';
import FaqSection from '../components/sections/FaqSection';
import EnquirySection from '../components/sections/EnquirySection';
import FinalCtaSection from '../components/sections/FinalCtaSection';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${SITE_URL}/#business`,
      name: 'MIDALCO',
      url: SITE_URL,
      description:
        'MIDALCO specifies, supplies, and installs PlastOne uPVC window and door systems in Wayanad, built to each opening.',
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Wayanad' },
        { '@type': 'AdministrativeArea', name: 'Kerala' },
      ],
      brand: { '@type': 'Brand', name: 'PlastOne' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'MIDALCO',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'ItemList',
      name: 'PlastOne uPVC Profile Systems',
      itemListElement: PROFILE_SYSTEMS.map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: `${p.id} ${p.t}`,
          category: p.cat,
          description: p.cf,
          brand: { '@type': 'Brand', name: 'PlastOne' },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: answer,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <canvas id="gl" aria-hidden="true" />
      <Navigation />
      <main id="top">
        <HeroSection />
        <StorySection />
        <IntroSection />
        <RangeSection />
        <ConfigsSection />
        <ProfilesSection />
        <WhySection />
        <ProcessSection />
        <GuidanceSection />
        <FaqSection />
        <EnquirySection />
        <FinalCtaSection />
      </main>
      <Footer />
      <Experience />
    </>
  );
}
