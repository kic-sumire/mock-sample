import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { RELATIONSHIP_LABEL } from '@/constants/relationship';
import type { UserInput } from '@/types';
import styles from './RegistrationPage.module.scss';

interface ConfirmStepProps {
  form: UserInput;
  submitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

/** ステップ2: 入力内容の確認 */
export function ConfirmStep({ form, submitting, onBack, onSubmit }: ConfirmStepProps) {
  return (
    <div className={styles.form}>
      <section className={styles.card}>
        <div className={styles.cardAccent} />
        <div className={styles.cardHead}>
          <Icon name="fact_check" filled className={styles.cardHeadIcon} />
          <h2 className={styles.cardTitle}>入力内容の確認</h2>
        </div>
        <p className={styles.confirmLead}>
          以下の内容で申し込みます。よろしければ「この内容で申し込む」を押してください。
        </p>

        <dl className={styles.defList}>
          <div className={styles.defRow}>
            <dt>氏名</dt>
            <dd>
              {form.lastName} {form.firstName}
            </dd>
          </div>
          <div className={styles.defRow}>
            <dt>生年月日</dt>
            <dd>{form.birthday}</dd>
          </div>
          <div className={styles.defRow}>
            <dt>メールアドレス</dt>
            <dd>{form.email}</dd>
          </div>
          <div className={styles.defRow}>
            <dt>電話番号</dt>
            <dd>{form.tel}</dd>
          </div>
        </dl>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <Icon name="family_restroom" filled className={styles.cardHeadIcon} />
          <h2 className={styles.cardTitle}>参加するお子様・ご家族（{form.family.length}名）</h2>
        </div>

        {form.family.length === 0 ? (
          <p className={styles.confirmEmpty}>登録された参加者はいません。</p>
        ) : (
          <div className={styles.familyConfirmList}>
            {form.family.map((m, i) => (
              <div className={styles.familyConfirmCard} key={i}>
                <span className={styles.familyBadge}>{i + 1}</span>
                <span className={styles.familyName}>
                  {m.lastName} {m.firstName}
                </span>
                <span className={styles.familyRel}>
                  {m.relationship ? RELATIONSHIP_LABEL[m.relationship] : '—'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className={styles.actionsSplit}>
        <Button
          type="button"
          variant="ghost"
          iconLeft="arrow_back"
          onClick={onBack}
          disabled={submitting}
        >
          修正する
        </Button>
        <Button
          type="button"
          variant="secondary"
          iconRight="check"
          onClick={onSubmit}
          disabled={submitting}
        >
          {submitting ? '送信中…' : 'この内容で申し込む'}
        </Button>
      </div>
    </div>
  );
}
