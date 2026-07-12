import type {
  Paginated,
  User,
  UserInput,
  UserListItem,
  UserSearchQuery,
} from '@/types';
import { SEED_USERS, STAFF_ACCOUNT } from './mockData';
import { validateUserInput } from './validation';

// =============================================================
// インメモリ・データストア（バックエンド API の疑似実装）
// localStorage に永続化し、リロードしても内容を保持する。
// メソッドは Promise を返し、実 API 呼び出しに近い書き味にする。
// =============================================================

const STORAGE_KEY = 'event-reg-mock:users';
const AUTH_KEY = 'event-reg-mock:auth';
const PER_PAGE = 25; // ドキュメントの「1-25件を表示」に合わせる
const LATENCY = 250; // 疑似的な通信遅延(ms)

/** API エラーを表す例外。status はHTTPステータス相当。 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public fieldErrors?: { name: string; message: string }[],
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY));
}

function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as User[];
  } catch {
    // 破損時はシードで初期化
  }
  saveUsers(SEED_USERS);
  return structuredClone(SEED_USERS);
}

function saveUsers(users: User[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function nextUserId(users: User[]): number {
  return users.reduce((max, u) => Math.max(max, u.id), 100) + 1;
}

function toInput(input: UserInput) {
  // 続柄が '' の family は事前バリデーションで弾かれる前提だが、保険で 9 に寄せる
  return input;
}

// -------------------------------------------------------------
// 認証（モック）
// -------------------------------------------------------------
export const auth = {
  isLoggedIn(): boolean {
    return localStorage.getItem(AUTH_KEY) === 'true';
  },

  /** POST /api/login 相当 */
  async login(loginId: string, password: string): Promise<{ loginId: string }> {
    await delay(null);
    if (loginId === STAFF_ACCOUNT.loginId && password === STAFF_ACCOUNT.password) {
      localStorage.setItem(AUTH_KEY, 'true');
      return { loginId };
    }
    // セキュリティ上、詳細は返さない（doc: status 400）
    throw new ApiError(400, 'Bad Request');
  },

  /** DELETE /api/logout 相当 */
  async logout(): Promise<void> {
    await delay(null);
    localStorage.removeItem(AUTH_KEY);
  },
};

// -------------------------------------------------------------
// 申し込み（users）
// -------------------------------------------------------------
export const usersApi = {
  /** POST /api/users 相当（申し込み登録） */
  async create(input: UserInput): Promise<User> {
    const errors = validateUserInput(input);
    if (errors.length > 0) {
      throw new ApiError(422, 'Unprocessable Entity', errors);
    }
    const users = loadUsers();
    const id = nextUserId(users);
    const now = new Date().toISOString();
    const clean = toInput(input);
    const user: User = {
      id,
      lastName: clean.lastName.trim(),
      firstName: clean.firstName.trim(),
      birthday: clean.birthday,
      email: clean.email.trim(),
      tel: clean.tel.trim(),
      family: clean.family.map((m, i) => ({
        id: id * 100 + i + 1,
        lastName: m.lastName.trim(),
        firstName: m.firstName.trim(),
        relationship: (m.relationship || 9) as User['family'][number]['relationship'],
      })),
      createdAt: now,
      updatedAt: now,
    };
    users.unshift(user);
    saveUsers(users);
    return delay(structuredClone(user));
  },

  /** GET /api/users 相当（一覧・検索・ページング, AND 検索） */
  async list(query: UserSearchQuery = {}): Promise<Paginated<UserListItem>> {
    if (!auth.isLoggedIn()) throw new ApiError(401, 'Unauthorized');

    const users = loadUsers();
    const name = query.name?.trim() ?? '';
    const email = query.email?.trim().toLowerCase() ?? '';
    const tel = query.tel?.trim() ?? '';

    const filtered = users.filter((u) => {
      const fullName = `${u.lastName}${u.firstName}`;
      const okName = !name || fullName.includes(name) || `${u.lastName} ${u.firstName}`.includes(name);
      const okEmail = !email || u.email.toLowerCase().includes(email);
      const okTel = !tel || u.tel.includes(tel);
      return okName && okEmail && okTel;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
    const page = Math.min(Math.max(1, query.page ?? 1), totalPages);
    const start = (page - 1) * PER_PAGE;
    const items = filtered.slice(start, start + PER_PAGE).map<UserListItem>((u) => ({
      id: u.id,
      lastName: u.lastName,
      firstName: u.firstName,
      email: u.email,
      tel: u.tel,
    }));

    return delay({ items, total, page, perPage: PER_PAGE, totalPages });
  },

  /** GET /api/users/{id} 相当（詳細） */
  async get(id: number): Promise<User> {
    if (!auth.isLoggedIn()) throw new ApiError(401, 'Unauthorized');
    const users = loadUsers();
    const user = users.find((u) => u.id === id);
    if (!user) throw new ApiError(404, 'Not Found');
    return delay(structuredClone(user));
  },

  /** PUT /api/users/{id} 相当（更新） */
  async update(id: number, input: UserInput): Promise<User> {
    if (!auth.isLoggedIn()) throw new ApiError(401, 'Unauthorized');
    const errors = validateUserInput(input);
    if (errors.length > 0) {
      throw new ApiError(422, 'Unprocessable Entity', errors);
    }
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new ApiError(404, 'Not Found');

    const prev = users[idx];
    const updated: User = {
      ...prev,
      lastName: input.lastName.trim(),
      firstName: input.firstName.trim(),
      birthday: input.birthday,
      email: input.email.trim(),
      tel: input.tel.trim(),
      family: input.family.map((m, i) => ({
        id: id * 100 + i + 1,
        lastName: m.lastName.trim(),
        firstName: m.firstName.trim(),
        relationship: (m.relationship || 9) as User['family'][number]['relationship'],
      })),
      updatedAt: new Date().toISOString(),
    };
    users[idx] = updated;
    saveUsers(users);
    return delay(structuredClone(updated));
  },

  /** DELETE /api/users/{id} 相当（削除） */
  async remove(id: number): Promise<void> {
    if (!auth.isLoggedIn()) throw new ApiError(401, 'Unauthorized');
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new ApiError(404, 'Not Found');
    users.splice(idx, 1);
    saveUsers(users);
    await delay(null);
  },

  /** モックデータを初期状態へ戻す（デモ用ユーティリティ） */
  async reset(): Promise<void> {
    saveUsers(SEED_USERS);
    await delay(null);
  },
};
