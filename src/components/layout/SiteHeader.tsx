'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Button, Dropdown } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faBars, faTimes, faGlobe } from '@fortawesome/free-solid-svg-icons';
import styles from './SiteHeader.module.scss';

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href={`/`} className={styles.logo}>
          <span className={styles.logoIcon}>⚡</span>
          <span className={styles.logoText}>StarterApp</span>
        </Link>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
          <Link href={`/`} className={styles.navLink}>
            Home
          </Link>
          <Link href={`/about-me`} className={styles.navLink}>
            About Me
          </Link>
          <a 
            href={process.env.NEXT_PUBLIC_GITHUB_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.navLink}
          >
            <FontAwesomeIcon icon={faGithub} /> GitHub
          </a>
        </nav>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <FontAwesomeIcon icon={mobileMenuOpen ? faTimes : faBars} />
        </button>
      </div>
    </header>
  );
}

