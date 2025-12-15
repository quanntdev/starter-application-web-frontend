'use client';

import { Spin } from 'antd';
import styles from './PrettyLoading.module.scss';

interface PrettyLoadingProps {
  message?: string;
}

export default function PrettyLoading({ message }: PrettyLoadingProps) {
  return (
    <div className={styles.container}>
      <Spin size="large" />
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

