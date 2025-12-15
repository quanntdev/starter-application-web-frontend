'use client';

import { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWindows } from '@fortawesome/free-brands-svg-icons';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import PrettyLoading from './PrettyLoading';
import styles from './WindowsEmailForm.module.scss';

interface WindowsEmailFormProps {
  onSuccess: () => void;
}

export default function WindowsEmailForm({ onSuccess }: WindowsEmailFormProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (values: { email: string }) => {
    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/v1/subscriptions/download`,
        {
          email: values.email,
          platform: 'windows',
        }
      );

      if (response.data.ok && response.data.downloadUrl) {
        setSuccess(true);
        message.success('Download started successfully!');

        // Trigger download
        setTimeout(() => {
          window.location.href = response.data.downloadUrl;
        }, 1000);

        setTimeout(() => {
          onSuccess();
          setSuccess(false);
          form.resetFields();
        }, 3000);
      }
    } catch (error: any) {
      console.error('Download error:', error);
      message.error(
        error.response?.data?.message || 'Failed to start download. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <PrettyLoading message="Preparing your download..." />;
  }

  if (success) {
    return (
      <div className={styles.successContainer}>
        <div className={styles.successIcon}>
          <FontAwesomeIcon icon={faCheckCircle} />
        </div>
        <h3 className={styles.successTitle}>Download Started!</h3>
        <p className={styles.successMessage}>
          Thank you for downloading StarterApp. Your download should begin shortly.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <FontAwesomeIcon icon={faWindows} className={styles.icon} />
        </div>
        <h3 className={styles.title}>Windows</h3>
      </div>

      <Form form={form} onFinish={handleSubmit} layout="vertical" className={styles.form}>
        <Form.Item
          name="email"
          label={<span className={styles.label}> Email</span>}
          rules={[
            { required: true, message: 'Email is required' },
            { type: 'email', message: 'Please enter a valid email address' },
          ]}
          className={styles.formItem}
        >
          <Input 
            size="large" 
            placeholder="Enter your email" 
            className={styles.input}
          />
        </Form.Item>

        <Form.Item className={styles.submitItem}>
          <Button 
            type="primary" 
            htmlType="submit" 
            size="large" 
            block
            className={styles.submitButton}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
