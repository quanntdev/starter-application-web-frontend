import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import AboutMeContent from '@/components/about/AboutMeContent';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'aboutMe' });

  return {
    title: t('title'),
    description: t('introValue'),
  };
}

export default function AboutMePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <AboutMeContent />
      </main>
      <SiteFooter />
    </>
  );
}

