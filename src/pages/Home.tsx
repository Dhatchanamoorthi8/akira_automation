import React, { lazy, Suspense } from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { Hero } from '../components/home/Hero';
import { TrustStrip } from '../components/home/TrustStrip';
import { createOrganizationSchema, createWebSiteSchema } from '../config/seo';

const AboutSection = lazy(() => import('../components/home/AboutSection').then(m => ({ default: m.AboutSection })));
const SolutionsGrid = lazy(() => import('../components/home/SolutionsGrid').then(m => ({ default: m.SolutionsGrid })));
const FeaturedProducts = lazy(() => import('../components/home/FeaturedProducts').then(m => ({ default: m.FeaturedProducts })));
const MultigaugingShowcase = lazy(() => import('../components/home/MultigaugingShowcase').then(m => ({ default: m.MultigaugingShowcase })));
const CustomerBenefits = lazy(() => import('../components/home/CustomerBenefits').then(m => ({ default: m.CustomerBenefits })));
const IndustriesSection = lazy(() => import('../components/home/IndustriesSection').then(m => ({ default: m.IndustriesSection })));
const AutomationSection = lazy(() => import('../components/home/AutomationSection').then(m => ({ default: m.AutomationSection })));
const WhyChooseUsSection = lazy(() => import('../components/home/WhyChooseUsSection').then(m => ({ default: m.WhyChooseUsSection })));
const ServiceSupportSection = lazy(() => import('../components/home/ServiceSupportSection').then(m => ({ default: m.ServiceSupportSection })));
const InstrumentsFixturesGallery = lazy(() => import('../components/home/InstrumentsFixturesGallery').then(m => ({ default: m.InstrumentsFixturesGallery })));
const EnquiryCTA = lazy(() => import('../components/home/EnquiryCTA').then(m => ({ default: m.EnquiryCTA })));
const ContactSection = lazy(() => import('../components/home/ContactSection').then(m => ({ default: m.ContactSection })));

export const Home: React.FC = () => {
  const homeSchemas = [
    createOrganizationSchema(),
    createWebSiteSchema()
  ];

  return (
    <>
      <SEOHead
        title="AKIRA PRECISION AUTOMATION | Precision • Innovation • Smart Solutions"
        description="AKIRA PRECISION AUTOMATION provides high-precision gauging fixtures, automated multi-gauging stations, air gauges, digital DRO displays, and work-holding solutions for manufacturing."
        keywords="AKIRA PRECISION AUTOMATION, Akira Precision Automation, Precision Gauging India, Multi Gauging Solutions, Air Gauging, Air Plug Gauge, Air Ring Gauge, Inspection Fixtures, Industrial Metrology"
        canonicalPath="/"
        structuredData={homeSchemas}
      />
      
      {/* 1. Hero */}
      <Hero />

      {/* 2. Trust / Strength Strip */}
      <TrustStrip />

      {/* 3. About Us */}
      <Suspense fallback={null}>
        <AboutSection />

      {/* 4. Core Solutions */}
      <SolutionsGrid />

      {/* 5. Featured Products */}
      <FeaturedProducts />

      {/* 6. Multi-Gauging Showcase */}
      <MultigaugingShowcase />

      {/* 7. Customer Benefits */}
      <CustomerBenefits />

      {/* 8. Industries We Serve */}
      <IndustriesSection />

      {/* 9. Automation & Technology */}
      <AutomationSection />

      {/* 10. Why Choose Us */}
      <WhyChooseUsSection />

      {/* 11. Service & Support */}
      <ServiceSupportSection />

      {/* 12. Instruments / Special Gauges */}
      <InstrumentsFixturesGallery />

      {/* 13. Enquiry CTA */}
      <EnquiryCTA />

      {/* 14. Contact Section */}
      <ContactSection />
      </Suspense>
    </>
  );
};
