Youtube-shorts block
![ChromeWebStoreVersion](https://img.shields.io/chrome-web-store/v/jiaopdjbehhjgokpphdfgmapkobbnmjp)
![MozillaAddon](https://img.shields.io/amo/v/youtube-shorts-block)
![License](https://img.shields.io/github/license/doma-itachi/Youtube-shorts-block)
![ChromeWebStoreUsers](https://img.shields.io/chrome-web-store/users/jiaopdjbehhjgokpphdfgmapkobbnmjp)
====
Readme (<a href="https://github.com/doma-itachi/Youtube-shorts-block" target="_blank">English</a>, 日本語版)  

## 概要
Youtubeのショート動画を普通の動画として表示します。  
また、左メニューの"ショート"タブを非表示にできます。 (設定で有効化)  

`youtube.com/shorts/"video_id" → youtube.com/watch?v="video_id"`

## 導入方法
- <a href="https://chrome.google.com/webstore/detail/youtube-shorts-block/jiaopdjbehhjgokpphdfgmapkobbnmjp" target="_blank">Google Chrome (またはChromium派生ブラウザ)</a>

- <a href="https://addons.mozilla.org/ja/firefox/addon/youtube-shorts-block/" target="_blank">Firefox</a>  
  - Firefoxの制限により、自動再生がデフォルトで無効になっています。アドレスバーから"音声と動画を許可"に設定してください。

`インストール後、一度ページを再読み込みしてください`

## ビルド方法
Node.js 22 と、パッケージマネージャーとして **npm または Bun** を推奨します。リポジトリのルートで、どちらか一方の手順に沿って依存関係をインストールし、目的に応じてビルドまたは開発用の監視を開始します。

| パッケージマネージャー | 依存関係のインストール | 配布用 ZIP の生成 | 開発用の監視開始 |
| --- | --- | --- | --- |
| npm | `npm ci` | `npm run build` | `npm run dev` |
| Bun | `bun install` | `bun run build` | `bun run dev` |

リポジトリのルートに Firefox 用と Chrome 用の ZIP が生成されます。Firefox 用は末尾が `_fx.zip`（1.5.6 の場合は `Youtube-shorts_block_v156_fx.zip`）で、Chrome 用はファイル名から `_fx` を除いたものです。

開発用の監視中は `dist/` にファイルが出力されます。

## Contribution
1. このリポジトリをフォーク ( https://github.com/doma-itachi/Youtube-shorts-block )
2. 変更を加えてからコミット ( git commit -m "Add some feature" )
3. ブランチにプッシュ ( git push origin master )
4. プルリクエストを作成

## 作者
土間いたち @itachi_yukari  
バグ報告や要望がある場合、DMか<a href="https://chrome.google.com/webstore/detail/youtube-shorts-block/jiaopdjbehhjgokpphdfgmapkobbnmjp" target="_blank">ウェブストア</a>まで連絡ください

## ライセンス
Copyright (c) 2022 土間いたち  
このプロジェクトはMITライセンスの下で公開されています
