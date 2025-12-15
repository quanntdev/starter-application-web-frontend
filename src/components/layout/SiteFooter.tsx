'use client';

import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import styles from './SiteFooter.module.scss';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.column}>
            <div className={styles.brand}>
              <span className={styles.brandIcon}>⚡</span>
              <span className={styles.brandText}>StarterApp</span>
            </div>
            <p className={styles.description}>
              StarterApp is a powerful, free, and secure application designed to enhance your productivity. Download now and experience the difference.
            </p>
            <div className={styles.social}>
              <a 
                href={process.env.NEXT_PUBLIC_GITHUB_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="GitHub"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a 
                href="https://www.linkedin.com/in/trongquan2002/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a 
                href="https://www.facebook.com/quan.nguyentrong.35325" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Facebook"
              >
                <FontAwesomeIcon icon={faFacebook} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Links</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about-me">About Me</Link>
              </li>
              <li>
                <a href={process.env.NEXT_PUBLIC_GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Connect</h4>
            <ul className={styles.linkList}>
              <li>
                <FontAwesomeIcon icon={faEnvelope} />
                <span>qquannguyentrong123@gmail.com</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faPhone} />
                <span>0853001127</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            Copyright {currentYear} StarterApp. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with <strong>Next.js</strong> by <strong>Nguyễn Trọng Quân</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
