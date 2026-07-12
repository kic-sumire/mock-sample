import type { RelationshipCode } from '@/types';

/** 続柄コードと表示ラベルの対応（API 設計に準拠） */
export const RELATIONSHIP_OPTIONS: { value: RelationshipCode; label: string }[] = [
  { value: 1, label: '母' },
  { value: 2, label: '父' },
  { value: 3, label: '兄弟姉妹' },
  { value: 4, label: '祖父母' },
  { value: 9, label: 'その他' },
];

export const RELATIONSHIP_LABEL: Record<RelationshipCode, string> = {
  1: '母',
  2: '父',
  3: '兄弟姉妹',
  4: '祖父母',
  9: 'その他',
};

/** 家族（family）の登録可能人数 */
export const FAMILY_MIN = 0;
export const FAMILY_MAX = 10;
