import { Icon } from '@/components/ui/Icon';
import type { User } from '@/types';
import styles from './RegistrationPage.module.scss';

/** ステップ3: 申し込み完了 */
export function CompleteStep({ user }: { user: User }) {
  return (
    <div className={styles.complete}>
      <div className={styles.completeIcon}>
        <Icon name="check_circle" filled />
      </div>
      <h2 className={styles.completeTitle}>申し込みが完了しました</h2>
      <p className={styles.completeLead}>
        {user.lastName} {user.firstName} 様、ご登録ありがとうございます。
        <br />
        確認メールを <strong>{user.email}</strong> 宛にお送りしました。
      </p>

      <p className={styles.completeNote}>
        ご不明な点はお問い合わせフォームよりご連絡ください。
      </p>
    </div>
  );
}
