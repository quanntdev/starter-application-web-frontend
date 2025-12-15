import { Metadata } from 'next';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import Hero from '@/components/landing/Hero';
import IntroProblemSolution from '@/components/landing/IntroProblemSolution';
import Features from '@/components/landing/Features';
import Pricing from '@/components/landing/Pricing';
import HowItWorks from '@/components/landing/HowItWorks';
import Download from '@/components/landing/Download';
import Faq from '@/components/landing/Faq';
import FinalCta from '@/components/landing/FinalCta';

export const metadata: Metadata = {
  title: 'StarterApp - Your Ultimate Desktop Application',
  description: 'Download StarterApp for Windows - A powerful, free, and secure desktop application.',
  keywords: 'StarterApp, desktop application, Windows, free, secure',
  openGraph: {
    title: 'StarterApp - Your Ultimate Desktop Application',
    description: 'Download StarterApp for Windows - A powerful, free, and secure desktop application.',
    type: 'website',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'StarterApp',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StarterApp - Your Ultimate Desktop Application',
    description: 'Download StarterApp for Windows - A powerful, free, and secure desktop application.',
  },
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <IntroProblemSolution />
        <Features />
        <Pricing />
        <HowItWorks />
        <Download />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

