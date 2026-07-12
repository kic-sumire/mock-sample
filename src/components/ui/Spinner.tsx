import styles from './Spinner.module.scss';

interface SpinnerProps {
  label?: string;
  /** ページ中央に大きく表示 */
  block?: boolean;
}

/** 読み込み中インジケータ */
export function Spinner({ label = '読み込み中…', block }: SpinnerProps) {
  return (
    <div className={block ? styles.block : styles.inline} role="status">
      <span className={styles.spinner} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
