'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGift, 
  faCertificate, 
  faShield, 
  faSync, 
  faBolt, 
  faCodeBranch 
} from '@fortawesome/free-solid-svg-icons';
import styles from './Features.module.scss';

const features = [
  { 
    icon: faGift, 
    title: 'Free Forever',
    description: 'Completely free with no hidden costs or subscriptions'
  },
  { 
    icon: faCertificate, 
    title: 'Verified & Trusted',
    description: 'Certified and verified by security experts worldwide'
  },
  { 
    icon: faShield, 
    title: 'Secure & Private',
    description: 'Your data is encrypted and protected at all times'
  },
  { 
    icon: faSync, 
    title: 'Auto Updates',
    description: 'Always stay up-to-date with automatic updates'
  },
  { 
    icon: faBolt, 
    title: 'Lightning Fast',
    description: 'Optimized performance for smooth experience'
  },
  { 
    icon: faCodeBranch, 
    title: 'Open Source',
    description: 'Transparent code available for everyone to review'
  },
];

export default function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Features of StarterApp</h2>
          <p className={styles.subtitle}>
            Everything you need for a powerful and secure desktop experience
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <FontAwesomeIcon icon={feature.icon} className={styles.icon} />
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
