import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import styles from './Field.module.scss';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** 必須マーク（*）を表示 */
  requiredMark?: boolean;
  /** 先頭の Material Symbols アイコン */
  icon?: string;
  hint?: string;
  error?: string;
  /** ラベル下の補助テキスト（姓/名 など） */
  subLabel?: string;
}

/** ラベル・アイコン・ヒント・エラーを備えたテキスト入力 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    { label, requiredMark, icon, hint, error, subLabel, id, className, ...rest },
    ref,
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;

    return (
      <div className={`${styles.field}${className ? ` ${className}` : ''}`}>
        {label && (
          <label className={styles.label} htmlFor={inputId}>
            {label}
            {requiredMark && <span className={styles.required}>*</span>}
          </label>
        )}
        <div className={styles.control}>
          {icon && <Icon name={icon} className={styles.leadingIcon} />}
          <input
            ref={ref}
            id={inputId}
            className={`${styles.input}${icon ? ` ${styles.hasIcon}` : ''}${
              error ? ` ${styles.invalid}` : ''
            }`}
            aria-invalid={error ? true : undefined}
            {...rest}
          />
        </div>
        {subLabel && <p className={styles.subLabel}>{subLabel}</p>}
        {error ? (
          <p className={styles.error}>{error}</p>
        ) : (
          hint && <p className={styles.hint}>{hint}</p>
        )}
      </div>
    );
  },
);
