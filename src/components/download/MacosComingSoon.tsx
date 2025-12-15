'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApple } from '@fortawesome/free-brands-svg-icons';
import styles from './MacosComingSoon.module.scss';

export default function MacosComingSoon() {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <FontAwesomeIcon icon={faApple} className={styles.icon} />
      </div>
      <h3 className={styles.title}>macOS Coming Soon</h3>
      <p className={styles.description}>
        We're working hard to bring StarterApp to macOS. Enter your email when you click 
        the macOS download button to be notified when it's ready.
      </p>
    </div>
  );
}
