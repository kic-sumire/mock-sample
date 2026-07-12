# いもほり体験 申し込みシステム（モック）

システム設計ドキュメントとデザイン（Kinship & Clarity）をもとに作成した、
**イベント申し込みシステムのフロントエンド・モック** です。
今回のイベント（いもほり体験）専用の構成になっています。

バックエンド・データベースは使用せず、**静的ファイルのみで動作** します。
API 相当の処理はブラウザ内のインメモリ・ストアで再現し、`localStorage` に永続化します。

## 技術スタック

| 項目 | 採用技術 |
| :--- | :--- |
| UI ライブラリ | React 18 |
| 言語 | TypeScript |
| スタイル | Sass (SCSS) + CSS Modules |
| ビルドツール | Vite 5 |
| ルーティング | React Router (HashRouter) |
| パッケージ管理 | pnpm |

## セットアップ

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm typecheck
```

- `pnpm install` … 依存関係のインストール
- `pnpm dev` … 開発サーバー起動（起動後に表示される `http://localhost:5173/` を開く）
- `pnpm build` … 本番ビルド（`dist/` に出力）
- `pnpm preview` … ビルド結果のプレビュー
- `pnpm typecheck` … 型チェックのみ

> 静的ホスティング（GitHub Pages 等）でもディープリンクが壊れないよう、
> ルーティングには `HashRouter` を採用しています（URL は `/#/staff/users` 形式）。

## 画面構成

### ユーザー向け

| 画面 | パス | 説明 |
| :--- | :--- | :--- |
| 申し込み登録 | `/` | 基本情報 → 確認 → 完了 の3ステップ。参加家族を最大10人まで追加可能 |

- バナーにイベントのイラスト画像、その下（入力ステップ）にイベント詳細（開催日時・場所・対象・参加費・持ち物）を掲載します。
- 確認・完了ステップではイベント詳細は表示しません。

### スタッフ向け（要ログイン）

| 画面 | パス | 説明 |
| :--- | :--- | :--- |
| ログイン | `/#/staff/login` | ログインID + パスワード認証 |
| 申し込み一覧 | `/#/staff/users` | 氏名・メール・電話番号での AND 検索、ページング（25件/ページ） |
| 申し込み詳細 | `/#/staff/users/:id` | 申込者情報と参加家族の閲覧 |
| 申し込み編集 | `/#/staff/users/:id/edit` | 申込内容の更新（保存時にトースト通知） |
| 申し込み削除 | （詳細画面から） | 確認モーダルを経て削除（削除時にトースト通知） |

> スタッフ画面はトップの申し込み画面から画面上のリンクでは遷移しません。上記の URL を直接開いてアクセスします。

### デモ用ログインアカウント

```
ログインID: admin
パスワード: password
```

## ディレクトリ構成

```
src/
├── main.tsx                  エントリポイント
├── App.tsx                   ルーティング定義 + ToastProvider
├── assets/
│   └── hero-imohori.jpg      申し込み画面のバナー画像
├── types/                    ドメイン型定義（DB / API 設計に対応）
├── constants/
│   ├── event.ts              イベント名・イベント詳細（開催日時・場所 等）
│   └── relationship.ts       続柄コードと家族の人数制約
├── data/
│   ├── mockData.ts           シードデータ（サンプル申し込み32件 + スタッフ）
│   ├── store.ts              API 疑似実装（インメモリ + localStorage）
│   └── validation.ts         入力バリデーション（API の制約に準拠）
├── components/
│   ├── ui/                   汎用 UI（Button / TextField / Select / Modal / Toast / Pagination / Spinner ...）
│   ├── forms/                申込者・家族の入力フォーム部品（登録・編集で共用）
│   └── layout/               レイアウト（公開用 / スタッフ用 / 認証ガード / ページ見出し）
├── features/
│   ├── registration/         申し込み登録フロー（ステッパー / 各ステップ / バナー / イベント詳細）
│   └── staff/                スタッフ管理画面（ログイン / 一覧 / 詳細 / 編集）
└── styles/                   デザイントークン・mixin・グローバルスタイル
```

## 主な設定ポイント

- **イベント情報**: イベント名・開催日時・場所・対象・参加費・持ち物は
  [`src/constants/event.ts`](src/constants/event.ts) に定数としてまとめています。ここを編集するだけで全画面に反映されます。
- **バナー画像**: [`src/assets/hero-imohori.jpg`](src/assets/hero-imohori.jpg) を差し替えると申し込み画面のバナーが変わります。
- **シードデータ**: [`src/data/mockData.ts`](src/data/mockData.ts) にサンプル申し込みとスタッフアカウントを定義しています。

## 仕様との対応

- **API 設計**: `src/data/store.ts` が各エンドポイント（`POST /api/users`、`GET /api/users` 等）を
  ステータスコード（201 / 200 / 401 / 404 / 422）付きで疑似再現します。
- **認証**: スタッフ管理画面は認証ガードで保護。未ログイン時はログイン画面へリダイレクトします。
  （※モックのため実際のセッション Cookie ではなく `localStorage` フラグで代替）
- **バリデーション**: 必須・最大文字数・メール／電話番号形式・家族の上限10人などをクライアント側で検証します。
- **デザイン**: `DESIGN.md`（Kinship & Clarity）のカラー・タイポグラフィ・角丸・余白を
  `src/styles/_tokens.scss` に落とし込み、全画面で一貫適用しています。

## モックとしての制約（本番実装との差異）

- データはブラウザの `localStorage` にのみ保存され、サーバーには送信されません。
- パスワードのハッシュ化、サーバーサイドセッション、Cookie 属性（HttpOnly / Secure / SameSite）は
  バックエンド側の責務のため未実装です。
- 確認メール送信は行いません（完了画面はメール送信を想定した表示のみ）。
- シードデータを初期状態へ戻したい場合は、ブラウザの `localStorage`（キー: `event-reg-mock:*`）を
  クリアしてリロードしてください。
```
localStorage.removeItem('event-reg-mock:users');
localStorage.removeItem('event-reg-mock:auth');
```
