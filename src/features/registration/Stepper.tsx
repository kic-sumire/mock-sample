import styles from './Stepper.module.scss';

const STEPS = ['基本情報', '確認', '完了'];

/** 申し込みフローの進捗ステッパー（1: 基本情報 / 2: 確認 / 3: 完了） */
export function Stepper({ current }: { current: 1 | 2 | 3 }) {
  const progress = ((current - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className={styles.stepper}>
      <div className={styles.track} />
      <div className={styles.progress} style={{ width: `${progress}%` }} />
      {STEPS.map((label, i) => {
        const step = i + 1;
        const state =
          step < current ? 'done' : step === current ? 'active' : 'todo';
        return (
          <div className={styles.step} key={label}>
            <div className={`${styles.circle} ${styles[state]}`}>
              {state === 'done' ? (
                <span className="material-symbols-outlined">check</span>
              ) : (
                step
              )}
            </div>
            <span
              className={`${styles.label} ${
                state === 'todo' ? styles.labelTodo : styles.labelOn
              }`}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
