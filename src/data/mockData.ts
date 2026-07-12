import type { User } from '@/types';

// =============================================================
// シードデータ（DB は使わず、静的にサンプル申し込みを用意）
// =============================================================

const LAST_NAMES = [
  '山田', '佐藤', '鈴木', '高橋', '田中', '伊藤', '渡辺', '中村',
  '小林', '加藤', '吉田', '山本', '斎藤', '松本', '井上', '木村',
  '林', '清水', '山口', '森',
];
const FIRST_NAMES = [
  '太郎', '花子', '一郎', '美咲', '健太', '陽菜', '大輔', '結衣',
  '翔太', 'さくら', '拓也', '愛', '直樹', '芽依', '涼介', '莉子',
  '悠斗', '美羽', '駿', '心春',
];

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function makeUser(i: number): User {
  const last = LAST_NAMES[i % LAST_NAMES.length];
  const first = FIRST_NAMES[(i * 7) % FIRST_NAMES.length];
  const romaLast = ['taro', 'hanako', 'ichiro', 'misaki', 'kenta'][i % 5];
  const carrier = ['090', '080', '070'][i % 3];
  const tel = `${carrier}-${pad((i * 13) % 100)}${pad((i * 29) % 100)}-${pad(
    (i * 37) % 100,
  )}${pad((i * 41) % 100)}`;
  const createdAt = `2024-05-${pad((i % 28) + 1)}T09:${pad((i * 3) % 60)}:00`;

  // 家族は 0〜4 名でばらつかせる
  const familyCount = i % 5;
  const family = Array.from({ length: familyCount }, (_, f) => ({
    id: i * 100 + f + 1,
    lastName: last,
    firstName: FIRST_NAMES[(i + f * 3 + 1) % FIRST_NAMES.length],
    relationship: ([1, 2, 3, 4, 9] as const)[(i + f) % 5],
  }));

  return {
    id: 100 + i,
    lastName: last,
    firstName: first,
    birthday: `19${pad(80 + (i % 20))}-${pad((i % 12) + 1)}-${pad((i % 27) + 1)}`,
    email: `${romaLast}.${last === '山田' ? 'yamada' : 'user'}${i}@example.com`,
    tel,
    family,
    createdAt,
    updatedAt: createdAt,
  };
}

/** 一覧・詳細で使うサンプル申し込みデータ（32 件） */
export const SEED_USERS: User[] = Array.from({ length: 32 }, (_, i) => makeUser(i));

/** ログイン用スタッフアカウント（モック認証） */
export const STAFF_ACCOUNT = {
  loginId: 'admin',
  password: 'password',
};
