# Repo Stack Lens

GitHub の公開リポジトリを開き、Chrome のツールバーから拡張を押すと、既定ブランチの技術スタックをロゴ付きで表示します。各候補をクリックすると、判定に使ったファイルを固定コミットで開けます。

## 使い方

1. Chrome で `chrome://extensions` を開き、デベロッパーモードを有効にします。
2. 「パッケージ化されていない拡張機能を読み込む」で、このプロジェクトの `extension` フォルダーを選びます。ビルドは不要です。
3. [Pinia](https://github.com/vuejs/pinia) などの公開リポジトリで「Repo Stack Lens」を開きます。

## 判定の読み方

| 信頼度 | 根拠の例 |
|---|---|
| 高 | package.json の依存・開発依存・peer・任意依存、Spring Boot のビルド宣言、言語固有の拡張子 |
| 中 | prisma/ や supabase/、フレームワークの設定ファイル |
| 低 | ルート README での名称の言及 |

信頼度は根拠の種類に対応します。数値的な確率ではありません。最も強い根拠をバッジに表示します。開発依存やモノレポ内のツールも対象なので、本番で稼働するスタックかどうかは根拠ファイルで確認できます。

「開発環境・AIツール」では .codex/ や CLAUDE.md、Copilot 指示などを検出します。AGENTS.md はツールを特定せず「エージェント向け指示」と表示します。docs/ 単独では AI 利用の根拠になりません。

## 解析範囲

GitHub API から既定ブランチのコミットとファイル一覧を取得し、浅い階層から最大12件の README・対応マニフェスト（各256,000バイト以下）を読みます。ファイル一覧の打ち切り、文書の省略、部分的な取得失敗は画面に表示します。examples、test、tests、fixtures、vendor などのディレクトリは除外します。対応技術とファイル名のルールは extension/detect.mjs にあります。認証不要で、API の利用制限を受けます。

## 有名OSSでの精度検証

固定コミットの依存宣言・ソースを基準に、2リポジトリで計17組の「リポジトリ × 候補技術」を照合しました。対象はリポジトリ全体で使う言語・依存・開発ツールです。評価には検出辞書の外にある技術も含め、対象プロジェクト自身の名前は依存技術から除きました。

| リポジトリ | 正しく検出 | 誤検出 | 見落とし | 正しく非検出 |
|---|---|---|---|---|
| [Express](https://github.com/expressjs/express/tree/43fca52d28a422c8be48fd489cbd4f2d6152bab6) | JavaScript、ESLint、Mocha | Express（README の自己紹介） | Supertest | React、Prisma |
| [Pinia](https://github.com/vuejs/pinia/tree/6a42c76b9535055cc9e7564c15a1bf4a18075703) | JavaScript、TypeScript、Vue、Vite、Vitest | なし | Rollup、Nuxt、VitePress | React、Prisma |

**適合率 8/9（88.9%）、再現率 8/12（66.7%）**。この値は選定した候補に限った結果です。Express の誤検出は低信頼度で、4件の見落としはいずれも辞書未登録でした。AI ツールについては実際の利用を確定できないため、この集計に含めていません。

Node.js 22 以上で `node --test validation/detect.test.mjs` を実行すると判定の回帰テストが動きます。`node validation/oss.mjs` は GitHub API から同じコミットを取得して上表の集計を再現します。

技術ロゴは [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0) を使用しています。ライセンスは extension/icons/LICENSE に同梱しています。
