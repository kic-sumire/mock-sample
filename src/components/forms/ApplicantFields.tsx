import { TextField } from '@/components/ui/TextField';
import type { UserInput } from '@/types';
import styles from './ApplicantFields.module.scss';

interface ApplicantFieldsProps {
  value: UserInput;
  onChange: (patch: Partial<UserInput>) => void;
  errors?: Record<string, string>;
}

/** 申込者（保護者）の基本情報入力（登録・編集で共用） */
export function ApplicantFields({ value, onChange, errors = {} }: ApplicantFieldsProps) {
  return (
    <div className={styles.fields}>
      <div className={styles.nameGroup}>
        <span className={styles.groupLabel}>
          氏名（漢字）<span className={styles.required}>*</span>
        </span>
        <div className={styles.nameRow}>
          <TextField
            placeholder="例：山田"
            subLabel="姓"
            value={value.lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            error={errors['last_name']}
            aria-label="申込者の姓"
          />
          <TextField
            placeholder="例：太郎"
            subLabel="名"
            value={value.firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            error={errors['first_name']}
            aria-label="申込者の名"
          />
        </div>
      </div>

      <TextField
        label="生年月日"
        requiredMark
        type="date"
        value={value.birthday}
        onChange={(e) => onChange({ birthday: e.target.value })}
        error={errors['birthday']}
      />

      <TextField
        label="メールアドレス"
        requiredMark
        type="email"
        placeholder="taro.yamada@example.com"
        value={value.email}
        onChange={(e) => onChange({ email: e.target.value })}
        hint="確認メールをお送りします。"
        error={errors['email']}
      />

      <TextField
        label="電話番号"
        requiredMark
        type="tel"
        placeholder="090-1234-5678"
        value={value.tel}
        onChange={(e) => onChange({ tel: e.target.value })}
        hint="当日連絡がつく番号をお願いします。"
        error={errors['tel']}
      />
    </div>
  );
}
