'use client';

import React, { useState } from 'react';
import styles from './styles.module.css';

export const EmailSignupForm: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle your sign-up logic here
    alert(`Signed up with: ${email}`);
  };

  return (
    <form
      className={styles.signupForm}
      onSubmit={handleSubmit}
      autoComplete="off"
    >
      <input
        className={styles.input}
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button className={styles.button} type="submit">
        SIGN UP NOW
      </button>
    </form>
  );
};
