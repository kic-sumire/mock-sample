import { TextField } from '@/components/ui/TextField';
import { Select } from '@/components/ui/Select';
import { Icon } from '@/components/ui/Icon';
import { RELATIONSHIP_OPTIONS, FAMILY_MAX } from '@/constants/relationship';
import type { FamilyMemberInput, RelationshipCode } from '@/types';
import styles from './FamilyEditor.module.scss';

export function emptyFamilyMember(): FamilyMemberInput {
  return { lastName: '', firstName: '', relationship: '' };
}

interface FamilyEditorProps {
  members: FamilyMemberInput[];
  onChange: (members: FamilyMemberInput[]) => void;
  /** フィールド名 → エラーメッセージ（family.{i}.last_name 形式） */
  errors?: Record<string, string>;
}

/** 参加するお子様・ご家族の入力（追加・削除可能） */
export function FamilyEditor({ members, onChange, errors = {} }: FamilyEditorProps) {
  const update = (index: number, patch: Partial<FamilyMemberInput>) => {
    onChange(members.map((m, i) => (i === index ? { ...m, ...patch } : m)));
  };

  const remove = (index: number) => {
    onChange(members.filter((_, i) => i !== index));
  };

  const add = () => {
    if (members.length >= FAMILY_MAX) return;
    onChange([...members, emptyFamilyMember()]);
  };

  return (
    <div className={styles.wrapper}>
      {members.length === 0 && (
        <p className={styles.empty}>
          参加するお子様・ご家族がいる場合は「家族情報を追加する」から登録してください。
        </p>
      )}

      <div className={styles.list}>
        {members.map((m, i) => (
          <div className={styles.card} key={i}>
            <button
              type="button"
              className={styles.removeButton}
              onClick={() => remove(i)}
              title="削除"
              aria-label={`参加者${i + 1}を削除`}
            >
              <Icon name="delete" />
            </button>

            <h3 className={styles.cardTitle}>
              <span className={styles.badge}>{i + 1}</span>
              参加者
            </h3>

            <div className={styles.grid}>
              <div className={styles.nameGroup}>
                <span className={styles.groupLabel}>
                  氏名<span className={styles.required}>*</span>
                </span>
                <div className={styles.nameRow}>
                  <TextField
                    placeholder="例：山田"
                    subLabel="姓"
                    value={m.lastName}
                    onChange={(e) => update(i, { lastName: e.target.value })}
                    error={errors[`family.${i}.last_name`]}
                    aria-label={`参加者${i + 1}の姓`}
                  />
                  <TextField
                    placeholder="例：花子"
                    subLabel="名"
                    value={m.firstName}
                    onChange={(e) => update(i, { firstName: e.target.value })}
                    error={errors[`family.${i}.first_name`]}
                    aria-label={`参加者${i + 1}の名`}
                  />
                </div>
              </div>

              <Select
                label="続柄"
                requiredMark
                placeholder="選択してください"
                options={RELATIONSHIP_OPTIONS}
                value={m.relationship}
                onChange={(e) =>
                  update(i, {
                    relationship: (e.target.value
                      ? (Number(e.target.value) as RelationshipCode)
                      : '') as RelationshipCode | '',
                  })
                }
                error={errors[`family.${i}.relationship`]}
                aria-label={`参加者${i + 1}の続柄`}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={styles.addButton}
        onClick={add}
        disabled={members.length >= FAMILY_MAX}
      >
        <Icon name="add" />
        家族情報を追加する
        {members.length >= FAMILY_MAX && (
          <span className={styles.limit}>（上限{FAMILY_MAX}人）</span>
        )}
      </button>
    </div>
  );
}
