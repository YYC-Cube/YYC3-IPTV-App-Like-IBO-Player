# IPTV 播放器（类 IBO Player） — YYC3-IPTV-App-Like-IBO-Player

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-IPTV-App-Like-IBO-Player/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-IPTV-App-Like-IBO-Player/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

浏览器端 IPTV 播放器（IBO Player 风格，葡萄牙语界面）：M3U 播放列表拉取与解析、频道分组浏览、HLS 直播播放、VOD、EPG 节目单、搜索与设置。基于 React 19 + hls.js + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **六分区 UI**（`src/App.tsx`）：Live TV / VOD / EPG / 搜索 / 设置，Sidebar 可折叠 + TopBar 分区标题。
- **M3U 解析器**（`src/lib/m3uParser.ts`，80 行）：`#EXTM3U` 校验、`#EXTINF` 属性解析（logo/group/tvgId）、画质自动识别（4K/FHD/HD/SD）、`fetchPlaylist` 带 15s 超时与 allorigins CORS 代理回退。
- **HLS 播放**（`src/components/HlsPlayer.tsx`）：hls.js 原生 MSE 播放，配 `VideoPlayer` 控件层。
- **内置频道数据**（`src/data/channels.ts`，348 行）：默认频道目录与分组。
- **LiveTV 频道网格**：加载态/失败态、频道选择与收藏（isFavorite）。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["App 分区状态机"]
    B --> C["LiveTV → fetchPlaylist/m3uParser"]
    C --> D["HlsPlayer + VideoPlayer HLS 播放"]
    B --> E["VOD / EPGGuide / Search / Settings"]
    B --> F["Sidebar 导航 · TopBar 标题"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/App.tsx` | 分区切换与布局 |
| `src/lib/m3uParser.ts` | M3U 解析、画质识别、playlist 拉取（含代理回退） |
| `src/components/HlsPlayer.tsx` | hls.js 播放器 |
| `src/data/channels.ts` | 内置频道数据 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 无账号、无内置追踪与遥测；播放列表客户端拉取并本地渲染。
- 播放列表 URL 由用户在设置中提供，第三方 M3U/HLS 源一律视为不可信内容。
- CORS 回退使用公共代理（allorigins），禁止经其提交凭据。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-iptv-app-like-ibo-player/README.md) · [架构说明](./docs/yyc3-iptv-app-like-ibo-player/yyc3-iptv-app-like-ibo-player-架构说明.md) · [快速开始与构建测试](./docs/yyc3-iptv-app-like-ibo-player/yyc3-iptv-app-like-ibo-player-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-iptv-app-like-ibo-player/yyc3-iptv-app-like-ibo-player-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A browser-based IPTV player (IBO Player style, Portuguese UI): M3U playlist fetching and parsing, channel group browsing, HLS live playback, VOD, EPG guide, search and settings. Built with React 19, hls.js, Vite 8 and Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Six-section UI** (`src/App.tsx`): Live TV / VOD / EPG / Search / Settings, collapsible Sidebar + TopBar section titles.
- **M3U parser** (`src/lib/m3uParser.ts`, 80 lines): `#EXTM3U` validation, `#EXTINF` attribute parsing (logo/group/tvgId), automatic quality detection (4K/FHD/HD/SD), `fetchPlaylist` with a 15s timeout and allorigins CORS proxy fallback.
- **HLS playback** (`src/components/HlsPlayer.tsx`): hls.js native MSE playback with a `VideoPlayer` controls layer.
- **Built-in channel data** (`src/data/channels.ts`, 348 lines): default channel catalog and groups.
- **LiveTV channel grid**: loading/failure states, channel selection and favorites (isFavorite).

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["App section state machine"]
    B --> C["LiveTV → fetchPlaylist/m3uParser"]
    C --> D["HlsPlayer + VideoPlayer HLS playback"]
    B --> E["VOD / EPGGuide / Search / Settings"]
    B --> F["Sidebar nav · TopBar title"]
```

### Security / Privacy

- No accounts, no built-in tracking or telemetry; playlists are fetched client-side and rendered locally.
- Playlist URLs are user-supplied in Settings; third-party M3U/HLS sources are treated as untrusted content.
- The CORS fallback uses a public proxy (allorigins) — never submit credentials through it.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
