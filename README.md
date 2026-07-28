# キャッシュレス最適化 (payment-optimizer)

複数のキャッシュレス決済(クレジットカード・電子マネー・QRコード決済など)を使い分けている人向けに、支出のたびに「その支払いは一番お得な決済手段だったか」を判定し、次に使うべきカードをリアルタイムに提案する家計管理Webアプリです。

**🔗 Live Demo**: https://payment-optimizer-snowy.vercel.app/login

## 背景・課題

複数のキャッシュレス決済を使い分けていると、「このお店・このカテゴリではこのカードが一番お得」という情報を頭の中だけで管理することになり、実際には最適でないカードで支払ってしまう機会損失が発生しがちです。本アプリは、この気づきにくい機会損失を可視化し、支払いの瞬間に「おすすめのカード」を提示することで防ぐことを目的としています。

## 主な機能

### 決済手段・支出の記録
- 決済手段(カード)の登録・有効/無効の切り替え・削除
- 支出の記録(金額・カテゴリ・店舗・支払日・メモ、使用したカードと紐付け)
- 今月の支出合計・実質支払額(還元後)・還元による節約額をダッシュボードで確認

### カテゴリ別の還元率最適化
- カードごとに「得意カテゴリ + そのカテゴリでの優遇還元率」を設定可能
- 支出記録フォームでカテゴリを選ぶと、その場で最もお得なカードをリアルタイムに提案
- 過去の支出が最適なカードで支払われていなかった場合、一覧に警告バッジを表示
- 今月の「最適でない支払いの件数」と「機会損失額」をダッシュボードに集計表示

### データ管理
- カテゴリ・決済手段・支出をタブ切り替えでまとめて確認できる一覧画面
- メール/パスワードによるユーザー認証(Supabase Auth)、ユーザーごとにデータを完全に分離

## 技術スタック

| 分類 | 技術 |
| --- | --- |
| フロントエンド | [Vite](https://vite.dev/) + [React](https://react.dev/) 19 + TypeScript |
| UI | [Chakra UI](https://chakra-ui.com/) v3 |
| ルーティング | [React Router](https://reactrouter.com/) v8 |
| サーバー状態管理 | [TanStack Query](https://tanstack.com/query) v5 |
| フォーム / バリデーション | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| バックエンド | [Supabase](https://supabase.com/)(PostgreSQL / Auth / Row Level Security) |
| テスト | [Vitest](https://vitest.dev/) + Testing Library |
| Lint / Format | [oxlint](https://oxc.rs/) + [Prettier](https://prettier.io/) + Husky/lint-staged |
| CI / デプロイ | GitHub Actions / Vercel |

## アーキテクチャ・設計で工夫した点

### Supabaseのデフォルト権限に関する落とし穴への対処
Supabaseは`public`スキーマに新規作成したテーブルに対し、`anon`(未ログインユーザー)ロールにもデフォルトで全CRUD権限を自動付与する設定になっています。開発中にこれへ気づいたのを機に、以降テーブルを作成・変更するたびに`GRANT`状況とRLSポリシーを確認し、個人データテーブルからは`anon`権限を明示的に剥奪する運用をルール化しました。

### 還元率のスナップショット保存
カードの還元率は後から変更されることがありますが、過去の支出記録の実質支払額が後から変わってしまうと家計簿として成立しません。そこで支出記録時点の還元率を`reward_rate_applied`として都度スナップショット保存し、実質支払額(`effective_amount`)はPostgreSQLのGenerated Columnとして`amount * (1 - reward_rate_applied)`から自動計算する設計にしています。

### カテゴリのマスタ化による表記ゆれ対策
当初、支出のカテゴリとカードの「得意カテゴリ」を両方自由入力にしていましたが、「ネット」と「ネットショッピング」のような表記ゆれがあると優遇判定が機能しないことに気づき、カテゴリを専用テーブルで管理してセレクト式に変更しました。

### 外部キー制約を活かした安全な削除
支出テーブルは決済手段を`ON DELETE RESTRICT`で参照しているため、支出記録済みのカードを誤って削除することはできません。DBレベルの制約をそのまま活かしつつ、アプリ側ではそのエラーを分かりやすいメッセージに変換して表示しています。

### 計算ロジックのユニットテスト
還元率の最適判定や機会損失額の集計など、家計簿アプリとして数値の正確性が特に重要なロジックは、Supabase通信やReactに依存しない純粋関数として切り出し、Vitestでユニットテストしています。

### PRベースの開発フロー
`main`ブランチは保護されており、リポジトリオーナー自身であっても直接pushはできず、必ずPull Requestを経由します。すべての変更はfeatureブランチで実装し、GitHub Actions上でLint・テスト・ビルドを自動チェックした上でマージしています。

## セットアップ

`.nvmrc` に記載のバージョンのNode.jsを使用する:

```bash
nvm use
npm install
```

Supabaseプロジェクトを用意し、`.env.local` にSupabaseの接続情報を設定する:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

```bash
npm run dev
```

## npm scripts

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 型チェック + 本番ビルド |
| `npm run preview` | ビルド成果物をローカルでプレビュー |
| `npm run lint` | oxlintでLint実行 |
| `npm run test` | Vitestをwatchモードで実行 |
| `npm run test:run` | Vitestを1回だけ実行 |

## 開発フロー

`main` ブランチは保護されており、リポジトリオーナー自身であっても直接pushできません。変更はfeatureブランチを作成し、Pull Request経由でマージします。

```bash
git checkout -b feature/xxx
# 変更 → commit
git push -u origin feature/xxx
# GitHub上でPull Requestを作成し、CIが通ったらマージ
```

## 今後の展望

- キャンペーン期間・条件を考慮したシミュレーション機能
- 店舗のマスタ化など、さらなる表記ゆれ対策
