# 20 · Opens with a 2-second launch screen

**The rule:** Every time your app opens, it shows a launch screen for **2 seconds**: your app's icon builds itself
(its background pops in, then the mark slides into place) and the app's name rises under it, on your app's background
colour. No loading bar. Your app loads behind it, so when the screen fades away everything is already there: no
half-drawn page, no jumping, no flicker. A tap skips it.

**How we check it:** We open your app from the home screen and in a browser, and time the launch screen: about 2
seconds, then a short fade. It must not show again when moving between screens inside the app, and it must not
slow your PageSpeed score below what [requirement 15](15-speed.md) asks.

**In the starter:** Already in `index.html`, right after `<body>` (between `<!-- readnit-launch` and
`<!-- /readnit-launch -->`). Change the icon, the name and the colours to your app's.

## Why it matters

The first second decides how an app feels. A calm, branded launch screen hides the moment when fonts, data and
pictures are still arriving, and tells people whose app they opened. Two seconds is long enough for a typical app to
be ready on a phone, and short enough not to feel slow.

## How to do it

1. Put this right after `<body>`, with your icon (inline SVG works best: it shows at once), name and colours:
   ```html
   <div id="rl" aria-hidden="true"><svg class="rl-i"><g class="rl-bg">…your icon's background…</g><g class="rl-mk">…the rest of your icon…</g></svg><b>My App</b></div>
   <style>/* see index.html in this starter: #rl covers the screen, the background pops in, the mark slides in, the name rises */</style>
   <script>(function(){var s=document.getElementById("rl");function go(){s.classList.add("out");setTimeout(function(){s.remove()},360)}s.onclick=go;requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(go,2000)})})})();</script>
   ```
2. Keep the CSS and the script inline (not in a separate file), so the launch screen paints in the first frame.
3. The 2 seconds count from when the page starts loading, not from when your code runs: a slow start doesn't make it longer.
4. Keep it moving with "Reduce motion" on too: many phones have it on, and a still launch screen looks broken. The animation is short and gentle, with no flashing.

## Don'ts

- Don't make it longer than 2 seconds, or wait for your data before closing it.
- Don't show it again on every screen change inside the app; only when the app opens.
- Don't put ads, offers, questions or a loading bar on it.

**Count the 2 seconds from when the screen shows, not from the page request.** On a phone with a slow connection the first paint can come a second or more after the request, so a timer counted from the request closes the animation before it has moved. Wait for the first frame (two `requestAnimationFrame` calls), then 2 seconds.

**Move HTML layers, not shapes inside the SVG.** Phones (Safari above all) run `transform` and `opacity` animations of HTML elements on the graphics chip, so they keep moving while your app loads; animations of shapes inside an `<svg>` run on the main thread and stop while it's busy. Put each moving part in its own `<div>` (with its own small `<svg>` inside) and animate the `<div>`.

**Skip it after a pull to refresh.** When someone pulls down to refresh ([requirement 21](21-pull-to-refresh.md)) and the page reloads, the launch screen must not play again. The starter's launch script checks `sessionStorage` for `rl-skip` and, if it's there, removes itself at once.
