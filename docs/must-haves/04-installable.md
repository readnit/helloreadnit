# 04 · Installable on the home screen, and says so

**The rule:** A web app manifest and icons (192, 512 and a maskable 512), plus an `apple-touch-icon` for iPhone. And the app itself shows people who opened it in a phone's browser how to save it to their home screen.

**How we check it:** We add it to the home screen on Android and iPhone: right name, right icon, opens full screen. We also open it in Safari on iPhone and Chrome on Android and check that the "save to home screen" prompt shows, and that it doesn't show on a computer or inside the saved app.

**In the starter:** `manifest.webmanifest`, `icons/`, and the `<link>` tags in `index.html`.

## Why it matters

Being on the home screen, like any other app, is the point of Readnit.

## How to do it

1. Link a manifest: `<link rel="manifest" href="manifest.webmanifest">`.
2. In it: `name`, `short_name` (12 characters or fewer, shown under the icon), `start_url`, `scope`, `id`, `display: "standalone"`, `background_color`, `theme_color`.
3. Icons: 192 × 192 and 512 × 512 PNG (`"purpose": "any"`), and a 512 × 512 **maskable** one whose artwork stays inside the middle 80 % (Android crops it into circles and squircles).
4. iPhone ignores manifest icons: add `<link rel="apple-touch-icon" href="icon-180.png">` (180 × 180, no transparency).
5. Add `<meta name="theme-color">` so the status bar matches your app.

## Show people how to save it (required)

Most people don't know a website can live on their home screen. If your app doesn't tell them, they use it once in
the browser and never find it again. So every app on Readnit shows a "save to home screen" prompt:

- **Only on phones, only in the browser.** Never on computers, and never inside the app once it's saved.
- **Android:** when the browser offers to install the app, one button that does it (`beforeinstallprompt`).
  Otherwise the two steps: the browser menu ⋮, then **Install app** or **Add to Home screen**.
- **iPhone:** the two steps: **Share**, then **Add to Home Screen** (there's no install button on iPhone).
- **Easy to close**, and once closed it stays away for a few days. Never on top of your launch animation, your
  "What's new" window or any other window.
- **In the language of your app.**

The easiest way is Readnit's script, which does all of the above in Portuguese, Spanish and English:

```html
<script src="https://readnit.com/sdk/install.js" data-name="My App" data-color="#E5283C" defer></script>
```

`data-name` is your app's name and `data-color` the colour of its buttons (otherwise your page's title and
`theme-color` are used). The icon shown is your `apple-touch-icon`. You can also copy the file into your app and load it
from your own address.

## Common mistakes

- A transparent iPhone icon (iPhone fills it with black).
- Logo too close to the edge of the maskable icon, so it gets cut.
- A long `short_name` that gets cut to "My Gre…".
- No prompt to save it, so people who open the link once never come back.

## Test it yourself

- Chrome DevTools → Application → Manifest: no errors, every icon shows.
- https://maskable.app to preview your maskable icon.
- Add it to the home screen on both phones.
- Open it in Safari on iPhone and in Chrome on Android: the "save to home screen" prompt shows. Open it on a computer and from the home screen: it doesn't.

---

[← All requirements](../requirements.md#must-have) · [Next: 05 · A service worker →](05-offline.md)
