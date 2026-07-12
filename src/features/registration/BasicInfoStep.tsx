import { ApplicantFields } from '@/components/forms/ApplicantFields';
import { FamilyEditor } from '@/components/forms/FamilyEditor';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import type { FamilyMemberInput, UserInput } from '@/types';
import styles from './RegistrationPage.module.scss';

interface BasicInfoStepProps {
  form: UserInput;
  errors: Record<string, string>;
  onChange: (patch: Partial<UserInput>) => void;
  onFamilyChange: (family: FamilyMemberInput[]) => void;
  onProceed: () => void;
}

/** ステップ1: 申込者情報と参加家族の入力 */
export function BasicInfoStep({
  form,
  errors,
  onChange,
  onFamilyChange,
  onProceed,
}: BasicInfoStepProps) {
  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onProceed();
      }}
      noValidate
    >
      {/* 申込者（保護者）情報 */}
      <section className={styles.card}>
        <div className={styles.cardAccent} />
        <div className={styles.cardHead}>
          <Icon name="person" filled className={styles.cardHeadIcon} />
          <h2 className={styles.cardTitle}>申込者（保護者）情報</h2>
        </div>
        <ApplicantFields value={form} onChange={onChange} errors={errors} />
      </section>

      {/* 参加するお子様・ご家族 */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <Icon name="family_restroom" filled className={styles.cardHeadIcon} />
          <h2 className={styles.cardTitle}>参加するお子様・ご家族</h2>
        </div>
        <FamilyEditor
          members={form.family}
          onChange={onFamilyChange}
          errors={errors}
        />
      </section>

      <div className={styles.actions}>
        <Button type="submit" variant="secondary" iconRight="arrow_forward">
          確認画面へ進む
        </Button>
      </div>
    </form>
  );
}
