Youtube-shorts block
![ChromeWebStoreVersion](https://img.shields.io/chrome-web-store/v/jiaopdjbehhjgokpphdfgmapkobbnmjp)
![MozillaAddon](https://img.shields.io/amo/v/youtube-shorts-block)
![License](https://img.shields.io/github/license/doma-itachi/Youtube-shorts-block)
![ChromeWebStoreUsers](https://img.shields.io/chrome-web-store/users/jiaopdjbehhjgokpphdfgmapkobbnmjp)
====
Readme (English, <a href="https://github.com/doma-itachi/Youtube-shorts-block/blob/master/readme_ja.md" target="_blank">日本語版</a>)  

## Description
Play the Youtube shorts video as if it were a normal video.  
And hide "shorts" tab from the left menu. (optional)  

`youtube.com/shorts/"video_id" → youtube.com/watch?v="video_id"`

## Installation
- <a href="https://chrome.google.com/webstore/detail/youtube-shorts-block/jiaopdjbehhjgokpphdfgmapkobbnmjp" target="_blank">For Chrome (or other chromium based browsers)</a>

- <a href="https://addons.mozilla.org/firefox/addon/youtube-shorts-block/" target="_blank">For Firefox</a>  
  - Due to Firefox limitations, autoplay is disabled by default, so please set "Allow Audio and Video" to autoplay.

`Please reload the page once after installation`

## Building the extension
We recommend **npm or Bun** with Node.js 22. From the repository root, follow the row for your preferred package manager.

| Package manager | Install dependencies | Build release ZIPs | Start development watcher |
| --- | --- | --- | --- |
| npm | `npm ci` | `npm run build` | `npm run dev` |
| Bun | `bun install` | `bun run build` | `bun run dev` |

The Firefox ZIP ends in `_fx.zip` (e.g. `Youtube-shorts_block_v156_fx.zip` for version 1.5.6). The Chrome ZIP has the same name without `_fx`. Both are written to the repository root.

The development watcher writes files to `dist/`.

## Contribution
1. Fork it ( https://github.com/doma-itachi/Youtube-shorts-block )
2. Change sources and commit ( git commit -m "Add some feature" )
3. Push to the branch ( git push origin master )
4. Create new Pull Request

## Author
土間いたち @itachi_yukari  
Please send bug reports and requests to DM or <a href="https://chrome.google.com/webstore/detail/youtube-shorts-block/jiaopdjbehhjgokpphdfgmapkobbnmjp" target="_blank">WebStore</a>

## License
Copyright (c) 2022 土間いたち  
This project is released under the MIT license
