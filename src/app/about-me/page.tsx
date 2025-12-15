import { Metadata } from 'next';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import AboutMeContent from '@/components/about/AboutMeContent';

export const metadata: Metadata = {
  title: 'About Me - Nguyễn Trọng Quân',
  description: 'Learn more about Nguyễn Trọng Quân, developer and creator of StarterApp.',
};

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
