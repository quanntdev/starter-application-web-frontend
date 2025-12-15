'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faCog, faRocket, faHeart } from '@fortawesome/free-solid-svg-icons';
import styles from './HowItWorks.module.scss';

const steps = [
  { 
    icon: faDownload, 
    title: 'Download',
    description: 'Download the installer from our website',
    color: '#4A9EFF' 
  },
  { 
    icon: faCog, 
    title: 'Install & Setup',
    description: 'Run the installer and follow the simple setup wizard',
    color: '#11998e' 
  },
  { 
    icon: faRocket, 
    title: 'Launch App',
    description: 'Open the application and start using it immediately',
    color: '#fa709a' 
  },
  { 
    icon: faHeart, 
    title: 'Enjoy',
    description: 'Experience the power and simplicity of StarterApp',
    color: '#38ef7d' 
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>How StarterApp Works</h2>
          <p className={styles.subtitle}>
            Get started in minutes with our simple 4-step process
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.stepWrapper}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>{index + 1}</div>
                <div className={styles.iconWrapper} style={{ background: step.color }}>
                  <FontAwesomeIcon icon={step.icon} className={styles.icon} />
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={styles.connector}>
                  <div className={styles.line}></div>
                  <div className={styles.arrow}>→</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
