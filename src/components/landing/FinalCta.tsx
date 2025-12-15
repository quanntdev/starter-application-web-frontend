'use client';

import { Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';
import styles from './FinalCta.module.scss';

export default function FinalCta() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Ready to Get Started?</h2>
          <p className={styles.subtitle}>
            Join thousands of users who are already experiencing the power of StarterApp. 
            Download now and transform your desktop experience today.
          </p>
          <div className={styles.buttons}>
            <Link href="#download">
              <Button
                size="large"
                className={styles.btnDownload}
                icon={<FontAwesomeIcon icon={faDownload} />}
              >
                Download Now
              </Button>
            </Link>
            <a 
              href={process.env.NEXT_PUBLIC_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="large"
                className={styles.btnGitHub}
                icon={<FontAwesomeIcon icon={faGithub} />}
              >
                Star on GitHub
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
