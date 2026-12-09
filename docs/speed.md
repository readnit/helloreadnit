# How Readnit rates speed

Every app page on Readnit shows a speed symbol next to its opens and saves:

| Symbol | Score | Means |
|---|---|---|
| **ϟ** | 90 to 100 | Fast: opens almost instantly on a phone. |
| **𓃹** | 50 to 89 | Rabbit: fine, but people notice a wait. |
| **𓆉** | 0 to 49 | Turtle: slow; many people give up before it loads. |

These are the same three bands Google uses for its PageSpeed colours (green, orange, red).

## Where the score comes from

- **Engine:** [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview), the same engine behind Google's [PageSpeed Insights](https://pagespeed.web.dev). Only the **Performance** category counts.
- **Device:** a mid-range phone on a slowed-down mobile connection (Lighthouse's standard mobile test), loading your app's address with an empty cache.
- **When:**
  - **When you submit**, Readnit runs Google PageSpeed on your link as soon as you type it, and shows you the score and the top three things to fix. That score is saved with your request and shown on your page once you're approved.
  - **After every update** (a new version number, or an update posted in My apps) Readnit measures your app again within 6 hours, and **once a month** it re-checks every listed app. Each app is measured up to twice and keeps its **best** result, so one slow moment on the network doesn't count against you.
- **You can check any time:** [pagespeed.web.dev](https://pagespeed.web.dev), choose **Mobile**. In Readnit, **My apps → Check speed** opens it for your app.

## What goes into the score

Lighthouse combines five measurements of the first load (weights as of Lighthouse 12):

| Measurement | What it means | Weight | Fast is under |
|---|---|---|---|
| **Largest Contentful Paint (LCP)** | When the biggest thing on screen (photo, heading) appears | 25% | 2.5 s |
| **Total Blocking Time (TBT)** | How long scripts freeze the page so taps don't respond | 30% | 200 ms |
| **Cumulative Layout Shift (CLS)** | How much things jump around while loading | 25% | 0.1 |
| **First Contentful Paint (FCP)** | When the first text or image appears | 10% | 1.8 s |
| **Speed Index** | How quickly the screen fills in | 10% | 3.4 s |

## The fixes that matter most

1. **Don't block the first paint.** Fonts and big stylesheets in `<head>` make the phone wait. Use system fonts, or load web fonts with `rel="preload" … onload` / `font-display: swap`. Put scripts at the end or mark them `defer`.
2. **Send less JavaScript.** Frameworks and big libraries cost the most (they drive Total Blocking Time). Load what each screen needs, when it needs it (`import()`).
3. **Load sign-in, analytics and chat widgets after the page shows.** Many of these add 100 KB or more and an extra frame. (If a sign-in button opens a popup, its helper must still be ready *before* the tap, or iPhone blocks the popup.)
4. **Small images.** WebP or AVIF, sized for a phone (a 4000 px photo for a 400 px slot is the classic mistake), `loading="lazy"` for anything below the fold, and `width`/`height` set so nothing jumps.
5. **Don't download data nobody looks at.** Lists should carry thumbnails; fetch the full photo or record when it's opened.
6. **Cache with a service worker**, so the second visit doesn't hit the network at all.
7. **Compress and cache on the server**: gzip or Brotli, and long cache headers for files whose names change when their content does.

This starter scores 100: one small stylesheet, one small script, system fonts, no framework.
