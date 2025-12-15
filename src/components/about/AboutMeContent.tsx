'use client';

import { Button } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faPhone, 
  faBriefcase, 
  faDownload,
  faHeart
} from '@fortawesome/free-solid-svg-icons';
import { 
  faGithub, 
  faLinkedin, 
  faFacebook 
} from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';
import styles from './AboutMeContent.module.scss';

export default function AboutMeContent() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>About Me</h1>
          <p className={styles.subtitle}>
            Get to know the developer behind StarterApp
          </p>
        </div>

        <div className={styles.content}>
          {/* Profile Card */}
          <div className={styles.profileCard}>
            <div className={styles.avatarWrapper}>
              <div className={styles.avatar}>
                <Image 
                  src="/images/about/avatar.jpg" 
                  alt="Nguyễn Trọng Quân"
                  width={200}
                  height={200}
                  className={styles.avatarImage}
                />
                <div className={styles.avatarGlow}></div>
              </div>
            </div>

            <div className={styles.info}>
              <div className={styles.infoItem}>
                <FontAwesomeIcon icon={faBriefcase} className={styles.infoIcon} />
                <div className={styles.infoContent}>
                  <strong className={styles.infoLabel}>Name</strong>
                  <span className={styles.infoValue}>Nguyễn Trọng Quân</span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FontAwesomeIcon icon={faBriefcase} className={styles.infoIcon} />
                <div className={styles.infoContent}>
                  <strong className={styles.infoLabel}>Job</strong>
                  <span className={styles.infoValue}>Developer</span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FontAwesomeIcon icon={faEnvelope} className={styles.infoIcon} />
                <div className={styles.infoContent}>
                  <strong className={styles.infoLabel}>Email</strong>
                  <a href="mailto:qquannguyentrong123@gmail.com" className={styles.infoValue}>
                    qquannguyentrong123@gmail.com
                  </a>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FontAwesomeIcon icon={faPhone} className={styles.infoIcon} />
                <div className={styles.infoContent}>
                  <strong className={styles.infoLabel}>Phone</strong>
                  <a href="tel:+84853001127" className={styles.infoValue}>0853001127</a>
                </div>
              </div>
            </div>

            <div className={styles.intro}>
              <h3 className={styles.introTitle}>Introduction</h3>
              <p className={styles.introText}>
                Hello, I'm a developer who loves creating useful tools and applications 
                to make life easier. StarterApp is one of my projects that I'm passionate about.
              </p>
            </div>

            <div className={styles.social}>
              <a 
                href="https://github.com/quanntdev" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <FontAwesomeIcon icon={faGithub} />
                <span>GitHub</span>
              </a>
              <a 
                href="https://www.linkedin.com/in/trongquan2002/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <FontAwesomeIcon icon={faLinkedin} />
                <span>LinkedIn</span>
              </a>
              <a 
                href="https://www.facebook.com/quan.nguyentrong.35325" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <FontAwesomeIcon icon={faFacebook} />
                <span>Facebook</span>
              </a>
            </div>

            <a 
              href="/files/cv.pdf"
              download
              className={styles.downloadButton}
            >
              <Button 
                type="primary" 
                size="large" 
                icon={<FontAwesomeIcon icon={faDownload} />}
                block
                className={styles.downloadButtonInner}
              >
                Download CV
              </Button>
            </a>
          </div>

          {/* Donate Card */}
          <div className={styles.donateCard}>
            <div className={styles.donateHeader}>
              <div className={styles.heartWrapper}>
                <FontAwesomeIcon icon={faHeart} className={styles.heartIcon} />
              </div>
              <h3 className={styles.donateTitle}>Support My Work</h3>
            </div>
            <p className={styles.donateText}>
              If you like my work and find StarterApp useful, please consider donating 
              to support the development and maintenance of this project.
            </p>
            <div className={styles.qrWrapper}>
              <div className={styles.qrContainer}>
                <Image 
                  src="/images/donate/qr.png" 
                  alt="Donate QR Code"
                  width={300}
                  height={300}
                  className={styles.qrImage}
                />
              </div>
            </div>
            <p className={styles.thankYou}>Thank you for your support! ❤️</p>
          </div>
        </div>
      </div>
    </section>
  );
}
