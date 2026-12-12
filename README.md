# Repo Stack Lens

GitHub の公開リポジトリを開き、Chrome のツールバーから拡張を押すと、既定ブランチの技術スタックをロゴ付きで表示します。各候補をクリックすると、判定に使ったファイルを固定コミットで開けます。

## Chrome に手動でインストールする（デベロッパーモード）

PC 版 Chrome に直接登録して使えます。ビルドや Node.js のインストールは不要です。

1. [最新版の ZIP をダウンロード](https://github.com/rui319420/repo-stack-lens/archive/refs/heads/main.zip)し、保存しておきたい場所に展開します。すでに Git でクローンしている場合は、そのフォルダーを使えます。
2. Chrome のアドレスバーに `chrome://extensions/` と入力して開きます。
3. 右上の **「デベロッパー モード」** をオンにします。
4. **「パッケージ化されていない拡張機能を読み込む」** をクリックします。
5. 展開先の **`repo-stack-lens-main/extension`** フォルダーを選択します。目印は、フォルダーを開いた直下に [manifest.json](extension/manifest.json) があることです。
6. 拡張機能の一覧に **Repo Stack Lens** が表示され、有効になっていれば登録完了です。

Chrome は登録したフォルダーからファイルを読み込むため、利用中はその場所に保管してください。

## 使い方

1. [Pinia](https://github.com/vuejs/pinia) など、GitHub の公開リポジトリを開きます。
2. Chrome 右上の拡張機能メニュー（パズルのアイコン）から **Repo Stack Lens** をクリックします。ピン留めすると、次回からツールバーのアイコンで起動できます。
3. ポップアップで技術名をクリックすると、判定の根拠とファイルへのリンクが表示されます。

## 手動でインストールした拡張機能を更新する

最新版の ZIP を展開し、登録済みの `extension` フォルダーの中身を最新版に差し替えます。Git でクローンした場合は、リポジトリのルートで `git pull --ff-only` を実行します。

更新後は `chrome://extensions/` を開き、**Repo Stack Lens** のカードにある再読み込みボタン（丸い矢印）をクリックしてください。

[Chrome 公式のインストール・再読み込み手順](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world?hl=ja#load-unpacked)

## 検出できる技術スタック・開発ツール一覧

開発環境や AI 関連の設定を含め、**7 カテゴリ・全 100 種類**に対応しています。カテゴリはポップアップの表示順です。

| カテゴリ | 件数 | 検出対象 |
|---|---:|---|
| 言語 | 16 | JavaScript、TypeScript、Java、Python、Rust、Go、C、C++、C#、Kotlin、Swift、PHP、Ruby、Dart、HTML、CSS |
| フレームワーク・ライブラリ | 23 | React、Vue、Next.js、Nuxt、Svelte、SvelteKit、Astro、Angular、Express、Spring Boot、NestJS、Fastify、Laravel、Rails、Tailwind CSS、Redux、Axios、React Native、Flutter、Electron、Unity、Godot、VitePress |
| データベース・サービス | 10 | PostgreSQL、MySQL、SQLite、MongoDB、Redis、Prisma、Sequelize、Mongoose、Supabase、Firebase |
| インフラ・デプロイ | 8 | Docker、Docker Compose、Terraform、Helm、Nginx、Vercel、Netlify、Cloudflare |
| 開発ツール | 21 | Vite、Rollup、Webpack、Vitest、Mocha、Supertest、Jest、Playwright、Cypress、ESLint、Prettier、npm、pnpm、Yarn、Bun、Composer、Gradle、Maven、CMake、Husky、Storybook |
| CI/CD | 6 | GitHub Actions、GitLab CI、CircleCI、Jenkins、Dependabot、Renovate |
| 開発環境・AIツール | 16 | VS Code、JetBrains IDE、Dev Containers、Cursor、Windsurf、Kiro、Codex、Claude Code、GitHub Copilot、Gemini CLI、Cline、Roo Code、Aider、OpenCode、MCP、エージェント向け指示 |

## 判定の読み方

| 信頼度 | 根拠の例 |
|---|---|
| 高 | package.json の依存・開発依存・peer・任意依存、Spring Boot のビルド宣言、言語固有の拡張子 |
| 中 | prisma/ や supabase/、フレームワークの設定ファイル |
| 低 | ルート README での名称の言及 |

信頼度は根拠の種類に対応します。数値的な確率ではありません。最も強い根拠をバッジに表示します。開発依存やモノレポ内のツールも対象なので、本番で稼働するスタックかどうかは根拠ファイルで確認できます。

「開発環境・AIツール」では .codex/ や CLAUDE.md、Copilot 指示などを検出します。AGENTS.md はツールを特定せず「エージェント向け指示」と表示します。docs/ 単独では AI 利用の根拠になりません。

## ファイル名と隠しフォルダによる検出

以下の判定には取得済みのファイル一覧を使います。設定ファイルの中身を追加で取得する必要はありません。

| カテゴリ | 判定例 |
|---|---|
| インフラ・デプロイ | Dockerfile、docker-compose.yml、compose.override.yaml、*.tf、vercel.json、netlify.toml |
| CI/CD | .github/workflows/ 直下の YAML、.circleci/config.yml、Jenkinsfile、.github/dependabot.yml |
| 開発ツール | pnpm-lock.yaml、yarn.lock、.husky/、.storybook/ |
| 開発環境・AIツール | .vscode/、.idea/、.devcontainer/devcontainer.json、.cursor/rules/、.windsurf/rules/、GEMINI.md |

設定の存在は信頼度「中」で表示します。ファイル名に複数の一致がある場合は代表の1件を表示し、依存宣言も見つかれば信頼度「高」に更新します。一部の候補にはロゴの代わりに略称や記号を表示します。

## 解析範囲

GitHub API から既定ブランチのコミットとファイル一覧を取得し、浅い階層から最大12件の README・対応マニフェスト（各256,000バイト以下）を読みます。ファイル一覧の打ち切り、文書の省略、部分的な取得失敗は画面に表示します。examples、test、tests、fixtures、vendor などのディレクトリは除外します。対応技術とファイル名のルールは extension/detect.mjs にあります。認証不要で、API の利用制限を受けます。

## 有名OSSでの精度検証

固定コミットの依存宣言・ソースを基準に、2リポジトリで計17組の「リポジトリ × 候補技術」を照合しました。対象はリポジトリ全体で使う言語・依存・開発ツールです。初回の評価で辞書に未登録だった4技術も含め、対象プロジェクト自身の名前は依存技術から除きました。

| リポジトリ | 正しく検出 | 誤検出 | 見落とし | 正しく非検出 |
|---|---|---|---|---|
| [Express](https://github.com/expressjs/express/tree/43fca52d28a422c8be48fd489cbd4f2d6152bab6) | JavaScript、ESLint、Mocha、Supertest | Express（README の自己紹介） | なし | React、Prisma |
| [Pinia](https://github.com/vuejs/pinia/tree/6a42c76b9535055cc9e7564c15a1bf4a18075703) | JavaScript、TypeScript、Vue、Vite、Vitest、Rollup、Nuxt、VitePress | なし | なし | React、Prisma |

**適合率 12/13（92.3%）、再現率 12/12（100%）**。初回の適合率は88.9%、再現率は66.7%でした。初回の見落とし4件を辞書に追加し、同じ17組で再評価しました。新規の検出対象全体の精度は未評価です。Express の自己紹介による誤検出が1件残っています。AI ツールについては実際の利用を確定できないため、この集計に含めていません。

Node.js 22 以上で `node --test validation/detect.test.mjs` を実行すると判定の回帰テストが動きます。`node validation/oss.mjs` は GitHub API から同じコミットを取得して上表の集計を再現します。

技術ロゴは [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0) を使用しています。ライセンスは extension/icons/LICENSE に同梱しています。
