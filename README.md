# payment-optimizer

支払い管理・最適化のためのWebアプリ。

## 技術スタック

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Chakra UI](https://chakra-ui.com/) v3(UI)
- [React Router](https://reactrouter.com/)(ルーティング)
- [TanStack Query](https://tanstack.com/query)(データ取得・キャッシュ)
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)(フォーム・バリデーション)
- [Supabase](https://supabase.com/)(バックエンド)
- [Vitest](https://vitest.dev/) + Testing Library(テスト)
- [oxlint](https://oxc.rs/)(Lint) + [Prettier](https://prettier.io/)(フォーマット)

## セットアップ

`.nvmrc` に記載のバージョンのNode.jsを使用する:

```bash
nvm use
npm install
```

`.env.local` にSupabaseの接続情報を設定する:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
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

`main` ブランチは保護されており、直接pushできません。変更はfeatureブランチを作成し、Pull Request経由でマージしてください。

```bash
git checkout -b feature/xxx
# 変更 → commit
git push -u origin feature/xxx
# GitHub上でPull Requestを作成し、CIが通ったらマージ
```
