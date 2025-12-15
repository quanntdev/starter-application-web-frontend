import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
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

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: t('keywords'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'website',
      locale: locale,
      url: process.env.NEXT_PUBLIC_SITE_URL,
      siteName: t('name'),
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
  };
}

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

