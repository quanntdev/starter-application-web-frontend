'use client';

import { useState, useEffect } from 'react';
import { Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import DownloadModal from '@/components/download/DownloadModal';
import styles from './Hero.module.scss';

const heroImages = ['/images/hero/01.png', '/images/hero/02.png', '/images/hero/03.png'];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'windows' | 'mac'>('windows');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    const downloadSection = document.getElementById('download');
    if (downloadSection) {
      downloadSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h1 className={styles.title}>Welcome to StarterApp</h1>
            <h2 className={styles.subtitle}>Your Ultimate Desktop Application</h2>
            <p className={styles.description}>
              A powerful, free, and secure application designed to enhance your productivity. Download now and experience the difference.
            </p>
            <div className={styles.actions}>
              <Button
                type="primary"
                size="large"
                icon={<FontAwesomeIcon icon={faDownload} />}
                onClick={handleDownload}
                className={styles.primaryBtn}
              >
                Download for Windows
              </Button>
              <Button
                size="large"
                onClick={handleDownload}
                className={styles.secondaryBtn}
              >
                Download for macOS
              </Button>
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={faGithub} />}
                href={process.env.NEXT_PUBLIC_GITHUB_URL}
                target="_blank"
                className={styles.githubBtn}
              >
                View on GitHub
              </Button>
            </div>
          </div>

          <div className={styles.imageSection}>
            <div className={styles.imageSlider}>
              {heroImages.map((img, index) => (
                <div
                  key={index}
                  className={`${styles.imageSlide} ${
                    index === currentImage ? styles.active : ''
                  }`}
                  style={{ backgroundImage: `url(${img})` }}
                />
              ))}
            </div>
            <div className={styles.indicators}>
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.indicator} ${
                    index === currentImage ? styles.activeIndicator : ''
                  }`}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <DownloadModal
        open={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        platform={selectedPlatform}
      />
    </>
  );
}

