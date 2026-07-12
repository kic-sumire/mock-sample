import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './Button.module.scss';

type Variant = 'primary' | 'secondary' | 'ghost' | 'neutral' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  /** 前後に置く Material Symbols アイコン名 */
  iconLeft?: string;
  iconRight?: string;
  fullWidth?: boolean;
  children: ReactNode;
}

/**
 * 共通ボタン。
 * - primary: Trust Blue（主要操作）
 * - secondary: Energy Orange（申込送信など目立たせる操作）
 * - ghost: 枠線のみ（キャンセル・戻る）
 * - neutral: 淡色（検索など）
 * - danger: 削除
 */
export function Button({
  variant = 'primary',
  iconLeft,
  iconRight,
  fullWidth,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}${
        fullWidth ? ` ${styles.fullWidth}` : ''
      }${className ? ` ${className}` : ''}`}
      {...rest}
    >
      {iconLeft && <Icon name={iconLeft} className={styles.icon} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} className={styles.icon} />}
    </button>
  );
}
