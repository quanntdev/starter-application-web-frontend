'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import styles from './IntroProblemSolution.module.scss';

export default function IntroProblemSolution() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.mainTitle}>Why Choose StarterApp?</h2>
        
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.icon} style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
              <FontAwesomeIcon icon={faExclamationTriangle} />
            </div>
            <h3 className={styles.cardTitle}>The Problem</h3>
            <p className={styles.cardText}>
              Most desktop applications are expensive, bloated with unnecessary features, 
              or lack the security and privacy you need. Finding a reliable, free, and 
              user-friendly solution can be challenging.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.icon} style={{ background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' }}>
              <FontAwesomeIcon icon={faCheckCircle} />
            </div>
            <h3 className={styles.cardTitle}>The Solution</h3>
            <p className={styles.cardText}>
              StarterApp provides a powerful, completely free desktop application with 
              enterprise-grade security. Simple, fast, and designed with your privacy in mind. 
              Everything you need, nothing you don't.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
