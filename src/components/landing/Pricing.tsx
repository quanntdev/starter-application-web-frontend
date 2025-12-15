'use client';

import { Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faDownload } from '@fortawesome/free-solid-svg-icons';
import styles from './Pricing.module.scss';

const plans = [
  { 
    name: 'Free Plan',
    price: '$0',
    period: 'Forever',
    features: [
      'Full desktop application access',
      'Basic features included',
      'Community support',
      'Regular updates'
    ],
    available: true 
  },
  { 
    name: 'Premium Plan',
    price: '$9.99',
    period: 'Per month',
    features: [
      'All Free features',
      'Priority support',
      'Advanced analytics',
      'Custom integrations'
    ],
    available: false 
  },
  { 
    name: 'Pro Plan',
    price: '$19.99',
    period: 'Per month',
    features: [
      'All Premium features',
      'Unlimited usage',
      'Dedicated account manager',
      'Early access to new features'
    ],
    available: false 
  },
];

export default function Pricing() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Simple, Transparent Pricing</h2>
          <p className={styles.subtitle}>
            Choose the plan that's right for you. Start for free, upgrade when you need more.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`${styles.planCard} ${!plan.available ? styles.comingSoon : ''} ${index === 0 ? styles.featured : ''}`}
            >
              {!plan.available && (
                <div className={styles.overlay}></div>
              )}
              
              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.priceWrapper}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.period}>/{plan.period}</span>
                </div>
              </div>

              <ul className={styles.features}>
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <FontAwesomeIcon icon={faCheck} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.available ? (
                <a href="#download" className={styles.downloadLink}>
                  <Button 
                    type="primary"
                    size="large" 
                    block
                    className={styles.downloadNowButton}
                    icon={<FontAwesomeIcon icon={faDownload} />}
                  >
                    Download Now
                  </Button>
                </a>
              ) : (
                <div className={styles.comingSoonWrapper}>
                  <Button 
                    size="large" 
                    block
                    disabled
                    className={styles.comingSoonButton}
                  >
                    COMING SOON
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
