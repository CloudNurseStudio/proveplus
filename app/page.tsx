import type { Metadata } from 'next';
import { NavigationBar } from './components/v2/NavigationBar';
import { FooterNav } from './components/v2/FooterNav';
import { HeroSection } from './components/v2/HeroSection';
import { MicroProbioticSection } from './components/v2/MicroProbioticSection';
import { ProductFeaturesSection } from './components/v2/ProductFeaturesSection';
import { GutSupportSection } from './components/v2/GutSupportSection';
import { BenefitsSection } from './components/v2/BenefitsSection';
import { CertificationSection } from './components/v2/CertificationSection';
import { TestimonialsSection } from './components/v2/TestimonialsSection';
import { EventsSection } from './components/v2/EventsSection';
import { ScrollAnimatedElement } from './components/v2/ScrollAnimatedElement';
import { PopupModal } from './components/v2/PopupModal';
import { getHomepagePoster, shareImageSize } from './lib/homepage-poster';

const previewHost = process.env.VERCEL_ENV === 'preview' ? process.env.VERCEL_URL : undefined;
const homeUrl = previewHost ? `https://${previewHost}/` : 'https://www.proveplus-th.com/';

export async function generateMetadata(): Promise<Metadata> {
  const { poster, shareFile } = await getHomepagePoster();
  const image = {
    url: new URL(`share/${shareFile}`, homeUrl),
    ...shareImageSize,
    type: 'image/jpeg',
    alt: poster.alt,
  };

  return {
    openGraph: { type: 'website', url: homeUrl, images: [image] },
    twitter: { card: 'summary_large_image', images: [image] },
  };
}

export default async function HomePage() {
  const { poster } = await getHomepagePoster();

  return (
    <div className="relative overflow-x-hidden min-h-screen w-screen bg-gradient-to-b from-white from-[4.238%] via-[#fef0ca] via-[47.881%] to-[#8fdafa]">
      <PopupModal poster={poster} />
      {/* <div className="hidden sm:block">
        <ScrollAnimatedElement />
      </div> */}

      <div className="fixed max-w-screen top-2 w-full sm:top-4 z-50 pointer-events-none">
        <div className="pointer-events-auto mx-auto w-full max-w-6xl px-2 sm:px-4">
          <NavigationBar />
        </div>
      </div>

      <main className="flex flex-col items-center gap-1 pt-24 sm:pt-28 md:pt-32" aria-label="Featured product">
        <HeroSection />
        <MicroProbioticSection />
        <GutSupportSection />

        <ProductFeaturesSection />

        
       
        
        <CertificationSection />
        <TestimonialsSection />
        <EventsSection />
      </main>

      <footer className="w-full mt-8 sm:mt-12 md:mt-16">
        <FooterNav />
      </footer>
    </div>
  );
}
