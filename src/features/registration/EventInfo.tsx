import { Icon } from '@/components/ui/Icon';
import { EVENT_INFO } from '@/constants/event';
import styles from './EventInfo.module.scss';

/** 申し込み画面のバナー下に表示するイベント詳細 */
export function EventInfo() {
  return (
    <section className={styles.card} aria-label="イベント詳細">
      <div className={styles.accent} />
      <div className={styles.head}>
        <Icon name="info" filled className={styles.headIcon} />
        <h2 className={styles.title}>イベント詳細</h2>
      </div>

      <dl className={styles.list}>
        {EVENT_INFO.map((item) => (
          <div className={styles.row} key={item.label}>
            <dt className={styles.term}>
              <Icon name={item.icon} className={styles.termIcon} />
              {item.label}
            </dt>
            <dd className={styles.desc}>
              <span className={styles.value}>{item.value}</span>
              {item.note && <span className={styles.note}>{item.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
