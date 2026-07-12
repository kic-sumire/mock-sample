import { forwardRef, useId } from 'react';
import type { SelectHTMLAttributes } from 'react';
import styles from './Field.module.scss';

interface Option {
  value: string | number;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  requiredMark?: boolean;
  options: Option[];
  placeholder?: string;
  error?: string;
}

/** 続柄などの単一選択に使うセレクトボックス */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, requiredMark, options, placeholder, error, id, className, value, ...rest },
  ref,
) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className={`${styles.field}${className ? ` ${className}` : ''}`}>
      {label && (
        <label className={styles.label} htmlFor={selectId}>
          {label}
          {requiredMark && <span className={styles.required}>*</span>}
        </label>
      )}
      <div className={styles.control}>
        <select
          ref={ref}
          id={selectId}
          className={`${styles.input} ${styles.select}${
            error ? ` ${styles.invalid}` : ''
          }`}
          aria-invalid={error ? true : undefined}
          value={value}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
});
