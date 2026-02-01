import { Navigation } from '@/app/components/Navigation';
import { HeroSection } from '@/app/components/HeroSection';
import { AboutSection } from '@/app/components/AboutSection';
import { ExpertiseSection } from '@/app/components/ExpertiseSection';
import { ExperienceSection } from '@/app/components/ExperienceSection';
import { PublicationsSection } from '@/app/components/PublicationsSection';
import { CertificationsSection } from '@/app/components/CertificationsSection';
import { TestimonialsSection } from '@/app/components/TestimonialsSection';
import { ContactSection } from '@/app/components/ContactSection';
import { Footer } from '@/app/components/Footer';
import { ScrollToTop } from '@/app/components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ExperienceSection />
        <PublicationsSection />
        <CertificationsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}