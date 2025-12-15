'use client';

import { useState } from 'react';
import { Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWindows, faApple } from '@fortawesome/free-brands-svg-icons';
import { faCheckCircle, faShield, faDownload } from '@fortawesome/free-solid-svg-icons';
import DownloadModal from '@/components/download/DownloadModal';
import styles from './Download.module.scss';

export default function Download() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'windows' | 'mac'>('windows');

  const handleDownload = (platform: 'windows' | 'mac') => {
    setSelectedPlatform(platform);
    setDownloadModalOpen(true);
  };

  const features = [
    { icon: faShield, text: 'Digitally signed and SHA256 verified' },
    { icon: faCheckCircle, text: 'Free forever, no hidden costs' },
    { icon: faDownload, text: 'Automatic update notifications' },
  ];

  return (
    <>
      <section id="download" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h2 className={styles.title}>Download StarterApp</h2>
            <p className={styles.subtitle}>
              Choose your platform and start your journey with StarterApp today
            </p>
          </div>

          <div className={styles.platformCards}>
            <div className={styles.platformCard}>
              <div className={styles.platformIcon}>
                <FontAwesomeIcon icon={faWindows} />
              </div>
              <h3 className={styles.platformName}>Windows</h3>
              <p className={styles.platformDesc}>Windows 10 or later</p>
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={faWindows} />}
                onClick={() => handleDownload('windows')}
                className={styles.btnWindows}
                block
              >
                Download for Windows
              </Button>
            </div>

            <div className={styles.platformCard}>
              <div className={styles.platformIcon}>
                <FontAwesomeIcon icon={faApple} />
              </div>
              <h3 className={styles.platformName}>macOS</h3>
              <p className={styles.platformDesc}>macOS 10.15 or later</p>
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={faApple} />}
                onClick={() => handleDownload('mac')}
                className={styles.btnMacos}
                block
              >
                Download for macOS
              </Button>
            </div>
          </div>

          <div className={styles.features}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureItem}>
                <FontAwesomeIcon icon={feature.icon} className={styles.featureIcon} />
                <span className={styles.featureText}>{feature.text}</span>
              </div>
            ))}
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
