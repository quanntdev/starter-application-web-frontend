'use client';

import { Collapse } from 'antd';
import styles from './Faq.module.scss';

const faqData = [
  {
    key: '1',
    label: 'Is StarterApp really free?',
    children: <p>Yes! StarterApp is completely free to use with no hidden costs or subscriptions. We believe in providing quality software accessible to everyone.</p>,
  },
  {
    key: '2',
    label: 'Is it safe to download?',
    children: <p>Absolutely! Our application is digitally signed and SHA256 verified. You can download with confidence knowing that the software hasn't been tampered with.</p>,
  },
  {
    key: '3',
    label: 'Does it work on Windows 10/11?',
    children: <p>Yes, StarterApp is fully compatible with Windows 10 and Windows 11. We test thoroughly on both platforms to ensure the best experience.</p>,
  },
  {
    key: '4',
    label: 'Will there be a macOS version?',
    children: <p>Yes! We're currently working on a macOS version. Enter your email when you click the macOS download button to be notified when it's ready.</p>,
  },
  {
    key: '5',
    label: 'How do I get updates?',
    children: <p>When you download StarterApp, you'll receive email notifications about new versions and features. The app will also notify you when updates are available.</p>,
  },
  {
    key: '6',
    label: 'Do you collect my data?',
    children: <p>No. We respect your privacy and do not collect any personal data. Your email is only used to send you important updates about StarterApp.</p>,
  },
];

export default function Faq() {
  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Frequently Asked Questions</h2>
          <p className={styles.subtitle}>Everything you need to know</p>
        </div>

        <Collapse 
          items={faqData} 
          defaultActiveKey={['1']} 
          className={styles.collapse}
          bordered={false}
        />
      </div>
    </section>
  );
}
