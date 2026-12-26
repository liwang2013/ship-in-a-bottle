# Voxel Ship in a Bottle · 体素瓶中船

[English](README.md) · **简体中文**

一个可视化**大模型评测**。十个模型拿到同一段提示词：用 **Three.js** 在一个 HTML 文件里造一艘封在玻璃瓶中的体素三桅帆船，再给它晴天、月夜和暴风雨。每件作品都能直接在浏览器里运行。

<p align="center">
  <a href="https://liwang2013.github.io/ship-in-a-bottle/?lang=zh"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="screenshots/banner-zh-still.webp">
    <img src="screenshots/banner-zh.webp" width="100%" alt="打开在线画廊：十个 AI 模型的体素瓶中船轮播">
  </picture></a>
</p>

<h3 align="center"><a href="https://liwang2013.github.io/ship-in-a-bottle/?lang=zh">▶ 点击打开在线画廊</a></h3>
<p align="center">十艘船，三种天气，直接在浏览器里运行</p>

首页一打开就是一片体素风暴海。点击天空召唤闪电，向下滚动，整片海会被收进瓶中。一个开关可以同时切换十艘船的天气，也可以任选两艘并排对比。

[画廊](#画廊) · [操作方法](#操作方法) · [提示词](#提示词) · [参数对比](#参数对比) · [看点](#看点) · [本地运行](#本地运行)

## 画廊

点击图片打开在线作品。大图为暴风雨，小图为晴天和月夜。

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-tempest.webp" alt="Claude Opus 5.6: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-sunny.webp" width="49%" alt="Claude Opus 5.6: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-night.webp" width="49%" alt="Claude Opus 5.6: 月夜"></a><br>
      <b>Claude Opus 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html">▶ 在线打开</a> · <a href="claude-opus-5.6.html">源码</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-tempest.webp" alt="Claude Sonnet 5.6: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-sunny.webp" width="49%" alt="Claude Sonnet 5.6: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-night.webp" width="49%" alt="Claude Sonnet 5.6: 月夜"></a><br>
      <b>Claude Sonnet 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html">▶ 在线打开</a> · <a href="claude-sonnet-5.6.html">源码</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-tempest.webp" alt="GPT 6.3 Astra: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-sunny.webp" width="49%" alt="GPT 6.3 Astra: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-night.webp" width="49%" alt="GPT 6.3 Astra: 月夜"></a><br>
      <b>GPT 6.3 Astra</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html">▶ 在线打开</a> · <a href="gpt-6.3-astra.html">源码</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-tempest.webp" alt="GPT 6.2 Sol: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-sunny.webp" width="49%" alt="GPT 6.2 Sol: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-night.webp" width="49%" alt="GPT 6.2 Sol: 月夜"></a><br>
      <b>GPT 6.2 Sol</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html">▶ 在线打开</a> · <a href="gpt-6.2-sol.html">源码</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html"><img src="screenshots/gemini-helium-tempest.webp" alt="Gemini Helium: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html"><img src="screenshots/gemini-helium-sunny.webp" width="49%" alt="Gemini Helium: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html"><img src="screenshots/gemini-helium-night.webp" width="49%" alt="Gemini Helium: 月夜"></a><br>
      <b>Gemini Helium</b> · Google<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html">▶ 在线打开</a> · <a href="gemini-helium.html">源码</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-tempest.webp" alt="Gemini 4 Neon: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-sunny.webp" width="49%" alt="Gemini 4 Neon: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-night.webp" width="49%" alt="Gemini 4 Neon: 月夜"></a><br>
      <b>Gemini 4 Neon</b> · Google<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html">▶ 在线打开</a> · <a href="gemini-4-neon.html">源码</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-tempest.webp" alt="DeepSeek V4.1 Flash 1214: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-sunny.webp" width="49%" alt="DeepSeek V4.1 Flash 1214: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-night.webp" width="49%" alt="DeepSeek V4.1 Flash 1214: 月夜"></a><br>
      <b>DeepSeek V4.1 Flash 1214</b> · DeepSeek<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html">▶ 在线打开</a> · <a href="deepseek-v4.1-flash-1214.html">源码</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-tempest.webp" alt="Muse Spark 1.3: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-sunny.webp" width="49%" alt="Muse Spark 1.3: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-night.webp" width="49%" alt="Muse Spark 1.3: 月夜"></a><br>
      <b>Muse Spark 1.3</b> · Meta<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html">▶ 在线打开</a> · <a href="muse-spark-1.3.html">源码</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html"><img src="screenshots/muse-ember-1.1-tempest.webp" alt="Muse Ember 1.1: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html"><img src="screenshots/muse-ember-1.1-sunny.webp" width="49%" alt="Muse Ember 1.1: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html"><img src="screenshots/muse-ember-1.1-night.webp" width="49%" alt="Muse Ember 1.1: 月夜"></a><br>
      <b>Muse Ember 1.1</b> · Meta<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html">▶ 在线打开</a> · <a href="muse-ember-1.1.html">源码</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html"><img src="screenshots/grok-bot-tempest.webp" alt="Grok Bot: 暴风雨"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html"><img src="screenshots/grok-bot-sunny.webp" width="49%" alt="Grok Bot: 晴天"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html"><img src="screenshots/grok-bot-night.webp" width="49%" alt="Grok Bot: 月夜"></a><br>
      <b>Grok Bot</b> · xAI<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html">▶ 在线打开</a> · <a href="grok-bot.html">源码</a>
    </td>
  </tr>
</table>

## 操作方法

| 操作 | 效果 |
| :-- | :-- |
| 拖动瓶子两端 | 让瓶子在支架上倾斜，海水随之晃动 |
| 点击瓶中的天空 | 根据天气劈下闪电、划过流星或吹来一阵风 |
| 拖动背景 | 旋转视角 |
| 滚动滚轮 | 从整张书桌拉近到甲板 |
| 拖动风力滑块 | 从 0 级无风到 10 级风暴 |
| 按 `H` | 隐藏或显示界面 |

声音由代码合成，可用各页面里的声音按钮开关。

## 提示词

所有模型拿到同一份需求，要点如下：

- 船、海、云、雨、软木塞、黄铜支架和船长书桌统一为体素风格
- 真实的玻璃：透光、厚度、菲涅尔反射和高光
- 晴天、月夜、暴风雨三种天气，平滑过渡
- 瓶子可在支架上倾斜，海水会晃动，船始终留在瓶内
- 天空可点击，带蒲福风级滑块，支持旋转和缩放视角
- 用 Web Audio API 合成风、雨、海浪、雷声和木船吱呀声

查看[完整提示词](prompt.md)（英文）。

## 参数对比

| 模型 | 厂商 | HTML 大小 (KB) | 行数 | 体素数（页面自报） | Three.js | 可离线运行 |
| :-- | :-- | --: | --: | --: | :-- | :-- |
| [Claude Opus 5.6](claude-opus-5.6.html) | Anthropic | 906.8 | 8,459 | 2,860,973 | r188 | 是 |
| [Claude Sonnet 5.6](claude-sonnet-5.6.html) | Anthropic | 29.0 | 378 | 62,024 | r149 | 否，需要 CDN |
| [GPT 6.3 Astra](gpt-6.3-astra.html) | OpenAI | 546.8 | 3,926 | 10,916 | r180 | 是 |
| [GPT 6.2 Sol](gpt-6.2-sol.html) | OpenAI | 712.5 | 930 | 13,424 | r160 | 是 |
| [Gemini Helium](gemini-helium.html) | Google | 662.4 | 4,880 | 38,793 | r188 | 是 |
| [Gemini 4 Neon](gemini-4-neon.html) | Google | 135.4 | 3,525 | 16,733 | r165 | 否，需要 CDN |
| [DeepSeek V4.1 Flash 1214](deepseek-v4.1-flash-1214.html) | DeepSeek | 229.3 | 4,593 | 17,642 | r160 | 否，需要 CDN |
| [Muse Spark 1.3](muse-spark-1.3.html) | Meta | 541.5 | 3,982 | 9,110 | r170 | 是 |
| [Muse Ember 1.1](muse-ember-1.1.html) | Meta | 80.3 | 1,670 | 5,955 | r160 | 否，需要 CDN |
| [Grok Bot](grok-bot.html) | xAI | 614.2 | 4,651 | 21,921 | r188 | 是 |

体素数是各页面自己显示的数字，个别页面运行时会小幅变化。各模型统计口径不同，不能当作排名。大小和行数包含内嵌的库代码。1 KB = 1,000 字节。

## 看点

- **玻璃：** 有没有折射和高光，还是只有一圈淡淡的轮廓？透过玻璃还能看清船吗？
- **海水：** 快速倾斜瓶子，海水有没有惯性，会不会漏出瓶外？
- **船：** 拉近看索具、船帆、船尾窗和灯笼，有没有穿模？
- **天气：** 从晴天切到暴风雨，天空、海水、烛光和声音是否一起变化？
- **体素风格：** 书桌、软木塞和支架也是方块搭的，还是只有船是？

## 本地运行

```bash
git clone https://github.com/liwang2013/ship-in-a-bottle.git
```

```bash
cd ship-in-a-bottle && python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。标注“需要 CDN”的页面要联网加载 Three.js。建议使用横屏桌面浏览器。

重拍截图并重新生成横幅（需要本机 Chrome，以及 `brew install webp` 提供的 `img2webp`）：

```bash
npm i --no-save puppeteer-core && node scripts/screenshot.mjs && node scripts/banner.mjs
```

## 说明

模型输出未经修改，只重命名了文件。截图为各页面的初始镜头，已隐藏界面。本项目为独立对比，与各模型厂商无关联。
