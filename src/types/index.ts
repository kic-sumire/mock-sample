// =============================================================
// ドメイン型定義（DB Design / API Design に対応）
// =============================================================

/** 続柄コード（1: 母 / 2: 父 / 3: 兄弟姉妹 / 4: 祖父母 / 9: その他） */
export type RelationshipCode = 1 | 2 | 3 | 4 | 9;

/** family テーブル相当 */
export interface FamilyMember {
  id: number;
  lastName: string;
  firstName: string;
  relationship: RelationshipCode;
}

/** user テーブル相当（申込者=保護者） */
export interface User {
  id: number;
  lastName: string;
  firstName: string;
  birthday: string; // YYYY-MM-DD
  email: string;
  tel: string;
  family: FamilyMember[];
  createdAt: string;
  updatedAt: string;
}

/** 一覧表示用の軽量ビュー（GET /api/users のレスポンス相当） */
export interface UserListItem {
  id: number;
  lastName: string;
  firstName: string;
  email: string;
  tel: string;
}

/** 申し込み登録／更新のフォーム入力値 */
export interface FamilyMemberInput {
  lastName: string;
  firstName: string;
  relationship: RelationshipCode | '';
}

export interface UserInput {
  lastName: string;
  firstName: string;
  birthday: string;
  email: string;
  tel: string;
  family: FamilyMemberInput[];
}

/** API のバリデーションエラー（status 422）相当 */
export interface FieldError {
  name: string;
  message: string;
}

/** 検索クエリ（GET /api/users のクエリパラメータ相当） */
export interface UserSearchQuery {
  name?: string;
  email?: string;
  tel?: string;
  page?: number;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}
