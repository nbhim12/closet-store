import React from 'react';
import styles from './Checkbox.module.scss';


interface Props {
  id?: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export default function Checkbox({ id, label, checked, onChange, className }: Props) {
  const inputId = id ?? `chk-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <label 
      htmlFor={inputId} 
      className={`${styles.label} ${className ?? ''}`}
    >
      <input
        className={styles.input}
        id={inputId}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 16, height: 16 }}
      />
      <span>{label}</span>
    </label>
  );
}
