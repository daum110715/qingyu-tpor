# 清雨Tpor毁号事件 · 完整档案

[![License: PolyForm Noncommercial](https://img.shields.io/badge/License-PolyForm_NC-orange)](LICENSE)
[![Live](https://img.shields.io/badge/Live-qingyutpor.wtf-red)](https://qingyutpor.wtf)
[![Archived on Arweave](https://img.shields.io/badge/Archived-Arweave-blueviolet)](https://app.ardrive.io/#/drives/b37affb9-7455-4634-9c4a-7ea16ad36333)

2026年3月，B站直播主播清雨Tpor在数千名观众面前，以"村规"为由，将忠实粉丝五月食伍持有23级粉丝牌、价值逾1亿游戏币的《三角洲行动》账号恶意清空。本项目是该事件的完整公开档案，持续跟进法律进展。

## 内容

- **当事人** — 施害方与受害方基本信息
- **背景** — 代打机制与「村规」的运作逻辑
- **时间线** — 从账号被毁到司法立案的完整还原
- **原话** — 清雨Tpor直播中的原始言论记录
- **法律** — 适用法条逐条分析（民法典、刑法）
- **定性** — 六维道德与社会层面深度评析
- **后续** — 平台处理、媒体报道、维权进展

## 技术栈

纯静态站点，无框架，无构建工具，开箱即用。

```
index.html          主文档
css/
  variables.css     设计 token（颜色、字体、间距）
  reset.css         基础重置 + 滚动条
  components.css    通用组件（卡片、徽章、网格）
  nav.css           导航栏 + 主题切换
  hero.css          首屏英雄区
  characters.css    当事人卡片
  timeline.css      时间线
  sections.css      各内容区块
  animations.css    入场动画
  responsive.css    响应式断点
js/
  loader.js         加载屏
  theme.js          亮/暗模式 + 字号切换（本地持久化）
  reveal.js         滚动入场动画
  counters.js       数字滚动计数
  interactions.js   导航高亮、滚动进度条
favicon.svg         自适应亮/暗的 SVG 图标
```

## 本地运行

无需安装任何依赖，直接用任意静态服务器打开即可：

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .

# 或直接用 VS Code Live Server 插件
```

然后访问 `http://localhost:8080`。

## 参与

- 如果你是受害者或掌握相关证据，欢迎通过以下方式联系
- 欢迎提交 PR 补充事实信息、修正错误或完善引用

| 渠道 | 地址 |
|---|---|
| 邮件 | mail@daum.pw |
| B站 | daum12569 |
| 微信 | daum12569 |
| QQ | 3998824676 / 2470293966 |
| GitHub Issues | [提交](https://github.com/daum110715/qingyu-tpor/issues) |

## 存档

本站源码已永久上链至 Arweave 区块链，确保内容不可篡改、永久可访问：

[ArDrive 链上存档](https://app.ardrive.io/#/drives/b37affb9-7455-4634-9c4a-7ea16ad36333)

## 许可证

[PolyForm Noncommercial License 1.0.0](LICENSE) — 允许非商业目的的使用、分发与修改，禁止任何形式的商业用途。

Copyright © 2026 qingyu-tpor.wtf Contributors
