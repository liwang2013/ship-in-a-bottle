# Voxel Ship in a Bottle

**English** · [简体中文](README.zh-CN.md)

A visual **LLM benchmark**. Ten models got the same prompt: build a voxel tall ship sealed in a glass bottle with **Three.js**, in one HTML file, then give it sun, moonlight and a tempest. Every result runs in your browser.

<p align="center">
  <a href="https://liwang2013.github.io/ship-in-a-bottle/"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="screenshots/banner-en-still.webp">
    <img src="screenshots/banner-en.webp" width="100%" alt="Open the live gallery: a slideshow of ten voxel ships in bottles, one per AI model">
  </picture></a>
</p>

<h3 align="center"><a href="https://liwang2013.github.io/ship-in-a-bottle/">▶ Click to open the live gallery</a></h3>
<p align="center">Ten ships, three weathers, all running in your browser</p>

The landing page opens in the middle of a voxel storm. Click the sky for lightning, then scroll to seal the whole sea in a bottle. One switch changes the weather across all ten ships, and any two can be compared side by side.

[Gallery](#gallery) · [Controls](#controls) · [Prompt](#prompt) · [Comparison](#comparison) · [What to look for](#what-to-look-for) · [Run locally](#run-locally)

## Gallery

Click a picture to open the live ship. Large: Tempest. Small: Sunny and Night.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-tempest.webp" alt="Claude Opus 5.6: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-sunny.webp" width="49%" alt="Claude Opus 5.6: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-night.webp" width="49%" alt="Claude Opus 5.6: Night"></a><br>
      <b>Claude Opus 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-opus-5.6.html">▶ Open live</a> · <a href="claude-opus-5.6.html">Source</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-tempest.webp" alt="Claude Sonnet 5.6: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-sunny.webp" width="49%" alt="Claude Sonnet 5.6: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-night.webp" width="49%" alt="Claude Sonnet 5.6: Night"></a><br>
      <b>Claude Sonnet 5.6</b> · Anthropic<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/claude-sonnet-5.6.html">▶ Open live</a> · <a href="claude-sonnet-5.6.html">Source</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-tempest.webp" alt="GPT 6.3 Astra: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-sunny.webp" width="49%" alt="GPT 6.3 Astra: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-night.webp" width="49%" alt="GPT 6.3 Astra: Night"></a><br>
      <b>GPT 6.3 Astra</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.3-astra.html">▶ Open live</a> · <a href="gpt-6.3-astra.html">Source</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-tempest.webp" alt="GPT 6.2 Sol: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-sunny.webp" width="49%" alt="GPT 6.2 Sol: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-night.webp" width="49%" alt="GPT 6.2 Sol: Night"></a><br>
      <b>GPT 6.2 Sol</b> · OpenAI<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gpt-6.2-sol.html">▶ Open live</a> · <a href="gpt-6.2-sol.html">Source</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html"><img src="screenshots/gemini-helium-tempest.webp" alt="Gemini Helium: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html"><img src="screenshots/gemini-helium-sunny.webp" width="49%" alt="Gemini Helium: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html"><img src="screenshots/gemini-helium-night.webp" width="49%" alt="Gemini Helium: Night"></a><br>
      <b>Gemini Helium</b> · Google<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-helium.html">▶ Open live</a> · <a href="gemini-helium.html">Source</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-tempest.webp" alt="Gemini 4 Neon: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-sunny.webp" width="49%" alt="Gemini 4 Neon: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-night.webp" width="49%" alt="Gemini 4 Neon: Night"></a><br>
      <b>Gemini 4 Neon</b> · Google<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/gemini-4-neon.html">▶ Open live</a> · <a href="gemini-4-neon.html">Source</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-tempest.webp" alt="DeepSeek V4.1 Flash 1214: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-sunny.webp" width="49%" alt="DeepSeek V4.1 Flash 1214: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-night.webp" width="49%" alt="DeepSeek V4.1 Flash 1214: Night"></a><br>
      <b>DeepSeek V4.1 Flash 1214</b> · DeepSeek<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/deepseek-v4.1-flash-1214.html">▶ Open live</a> · <a href="deepseek-v4.1-flash-1214.html">Source</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-tempest.webp" alt="Muse Spark 1.3: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-sunny.webp" width="49%" alt="Muse Spark 1.3: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-night.webp" width="49%" alt="Muse Spark 1.3: Night"></a><br>
      <b>Muse Spark 1.3</b> · Meta<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-spark-1.3.html">▶ Open live</a> · <a href="muse-spark-1.3.html">Source</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html"><img src="screenshots/muse-ember-1.1-tempest.webp" alt="Muse Ember 1.1: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html"><img src="screenshots/muse-ember-1.1-sunny.webp" width="49%" alt="Muse Ember 1.1: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html"><img src="screenshots/muse-ember-1.1-night.webp" width="49%" alt="Muse Ember 1.1: Night"></a><br>
      <b>Muse Ember 1.1</b> · Meta<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/muse-ember-1.1.html">▶ Open live</a> · <a href="muse-ember-1.1.html">Source</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html"><img src="screenshots/grok-bot-tempest.webp" alt="Grok Bot: Tempest"></a><br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html"><img src="screenshots/grok-bot-sunny.webp" width="49%" alt="Grok Bot: Sunny"></a>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html"><img src="screenshots/grok-bot-night.webp" width="49%" alt="Grok Bot: Night"></a><br>
      <b>Grok Bot</b> · xAI<br>
      <a href="https://liwang2013.github.io/ship-in-a-bottle/grok-bot.html">▶ Open live</a> · <a href="grok-bot.html">Source</a>
    </td>
  </tr>
</table>

## Controls

| Do this | To |
| :-- | :-- |
| Drag either end of the bottle | Tip it on its stand and slosh the sea |
| Click the sky inside the bottle | Strike lightning, loose a shooting star or send a gust, depending on the weather |
| Drag the background | Orbit the camera |
| Scroll | Zoom from the whole desk down to the deck |
| Move the wind slider | Go from Force 0 Calm to Force 10 Storm |
| Press `H` | Hide or show the interface |

Sound is generated in code. Use the sound button in each page to turn it on or off.

## Prompt

Every model received the same brief. It asks for:

- a cohesive voxel style for the ship, sea, clouds, rain, cork, brass stand and captain's desk
- realistic glass: transmission, thickness, Fresnel reflections and highlights
- three weathers, Sunny, Night and Tempest, that blend smoothly
- a bottle that tips on its gimbal, with water that sloshes and a ship that stays inside
- a clickable sky, a Beaufort wind slider and orbit and zoom controls
- wind, rain, surf, thunder and creaking timber synthesised with the Web Audio API

Read the [full prompt](prompt.md).

## Comparison

| Model | Made by | HTML size (KB) | Lines | Voxels, self-reported | Three.js | Works offline |
| :-- | :-- | --: | --: | --: | :-- | :-- |
| [Claude Opus 5.6](claude-opus-5.6.html) | Anthropic | 906.8 | 8,459 | 2,860,973 | r188 | Yes |
| [Claude Sonnet 5.6](claude-sonnet-5.6.html) | Anthropic | 29.0 | 378 | 62,024 | r149 | No, needs a CDN |
| [GPT 6.3 Astra](gpt-6.3-astra.html) | OpenAI | 546.8 | 3,926 | 10,916 | r180 | Yes |
| [GPT 6.2 Sol](gpt-6.2-sol.html) | OpenAI | 712.5 | 930 | 13,424 | r160 | Yes |
| [Gemini Helium](gemini-helium.html) | Google | 662.4 | 4,880 | 38,793 | r188 | Yes |
| [Gemini 4 Neon](gemini-4-neon.html) | Google | 135.4 | 3,525 | 16,733 | r165 | No, needs a CDN |
| [DeepSeek V4.1 Flash 1214](deepseek-v4.1-flash-1214.html) | DeepSeek | 229.3 | 4,593 | 17,642 | r160 | No, needs a CDN |
| [Muse Spark 1.3](muse-spark-1.3.html) | Meta | 541.5 | 3,982 | 9,110 | r170 | Yes |
| [Muse Ember 1.1](muse-ember-1.1.html) | Meta | 80.3 | 1,670 | 5,955 | r160 | No, needs a CDN |
| [Grok Bot](grok-bot.html) | xAI | 614.2 | 4,651 | 21,921 | r188 | Yes |

Voxel counts are what each page displays about itself, and a few change slightly while running. Every model counts differently, so do not read them as a ranking. Size and lines include any bundled library code. 1 KB = 1,000 bytes.

## What to look for

- **Glass:** does it refract and catch light, or is it a faint outline? Can you still read the ship through it?
- **Water:** tip the bottle fast. Does the sea carry momentum and stay inside the glass?
- **Ship:** zoom in on the rigging, sails, stern windows and lanterns. Does anything clip?
- **Weather:** switch from Sunny to Tempest. Do sky, sea, candles and sound change together?
- **Voxel style:** are the desk, cork and stand cubes too, or only the ship?

## Run locally

```bash
git clone https://github.com/liwang2013/ship-in-a-bottle.git
```

```bash
cd ship-in-a-bottle && python3 -m http.server 8000
```

Then open `http://localhost:8000`. Pages marked "needs a CDN" load Three.js from the internet. A desktop browser in landscape works best.

To retake the screenshots and rebuild the banner (needs a local Chrome and `img2webp`, from `brew install webp`):

```bash
npm i --no-save puppeteer-core && node scripts/screenshot.mjs && node scripts/banner.mjs
```

## Notes

The model outputs are published unedited; only the files were renamed. Screenshots show each page's opening camera with its interface hidden. This is an independent comparison, not affiliated with any model provider.
