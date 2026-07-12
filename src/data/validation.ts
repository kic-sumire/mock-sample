import type { FieldError, UserInput } from '@/types';
import { FAMILY_MAX } from '@/constants/relationship';

// =============================================================
// 入力バリデーション（API Design の制約に準拠）
// =============================================================

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEL_RE = /^[0-9-]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * 申し込み内容を検証し、エラー配列を返す（空なら妥当）。
 * name は API の errors.[n].name に合わせたフィールド識別子。
 */
export function validateUserInput(input: UserInput): FieldError[] {
  const errors: FieldError[] = [];

  const req = (name: string, value: string, label: string, max: number) => {
    const v = value.trim();
    if (!v) {
      errors.push({ name, message: `${label}は必須です` });
    } else if (v.length > max) {
      errors.push({ name, message: `${label}は${max}文字以内で入力してください` });
    }
  };

  req('last_name', input.lastName, '姓', 20);
  req('first_name', input.firstName, '名', 20);

  // 生年月日
  if (!input.birthday) {
    errors.push({ name: 'birthday', message: '生年月日は必須です' });
  } else if (!DATE_RE.test(input.birthday)) {
    errors.push({ name: 'birthday', message: '生年月日の形式が正しくありません' });
  }

  // メール
  if (!input.email.trim()) {
    errors.push({ name: 'email', message: 'メールアドレスは必須です' });
  } else if (input.email.length > 100) {
    errors.push({ name: 'email', message: 'メールアドレスは100文字以内で入力してください' });
  } else if (!EMAIL_RE.test(input.email)) {
    errors.push({ name: 'email', message: 'メールアドレスの形式が正しくありません' });
  }

  // 電話番号
  if (!input.tel.trim()) {
    errors.push({ name: 'tel', message: '電話番号は必須です' });
  } else if (input.tel.length > 15) {
    errors.push({ name: 'tel', message: '電話番号は15文字以内で入力してください' });
  } else if (!TEL_RE.test(input.tel)) {
    errors.push({ name: 'tel', message: '電話番号は数字とハイフンのみで入力してください' });
  }

  // 家族
  if (input.family.length > FAMILY_MAX) {
    errors.push({ name: 'family', message: `家族は${FAMILY_MAX}人まで登録できます` });
  }
  input.family.forEach((m, i) => {
    req(`family.${i}.last_name`, m.lastName, `家族${i + 1}の姓`, 20);
    req(`family.${i}.first_name`, m.firstName, `家族${i + 1}の名`, 20);
    if (m.relationship === '') {
      errors.push({ name: `family.${i}.relationship`, message: `家族${i + 1}の続柄を選択してください` });
    }
  });

  return errors;
}

/** エラー配列をフィールド名 → メッセージの Map に変換 */
export function toErrorMap(errors: FieldError[]): Record<string, string> {
  const map: Record<string, string> = {};
  for (const e of errors) {
    if (!map[e.name]) map[e.name] = e.message;
  }
  return map;
}
