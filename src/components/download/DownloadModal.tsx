'use client';

import { Modal } from 'antd';
import WindowsEmailForm from './WindowsEmailForm';
import MacosComingSoon from './MacosComingSoon';
import styles from './DownloadModal.module.scss';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  platform: 'windows' | 'mac';
}

export default function DownloadModal({ open, onClose, platform }: DownloadModalProps) {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={520}
      centered
      className={styles.modal}
      closeIcon={<span className={styles.closeIcon}>×</span>}
      styles={{
        content: {
          backgroundColor: '#1a1a1a',
          borderRadius: '24px',
          border: '1px solid rgba(74, 158, 255, 0.2)',
          padding: '0',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        },
        header: {
          backgroundColor: 'transparent',
          borderBottom: 'none',
          padding: '1.5rem 1.5rem 0',
        },
        body: {
          padding: '0 1.5rem 1.5rem',
        },
        mask: {
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(4px)',
        },
      }}
    >
      {platform === 'windows' ? (
        <WindowsEmailForm onSuccess={onClose} />
      ) : (
        <MacosComingSoon />
      )}
    </Modal>
  );
}
