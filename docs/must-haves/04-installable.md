# 04 · Installable on the home screen

**The rule:** A web app manifest and icons (192, 512 and a maskable 512), plus an `apple-touch-icon` for iPhone.

**How we check it:** We add it to the home screen on Android and iPhone: right name, right icon, opens full screen.

**In the starter:** `manifest.webmanifest`, `icons/`, and the `<link>` tags in `index.html`.

## Why it matters

Being on the home screen, like any other app, is the point of Readnit.

## How to do it

1. Link a manifest: `<link rel="manifest" href="manifest.webmanifest">`.
2. In it: `name`, `short_name` (12 characters or fewer, shown under the icon), `start_url`, `scope`, `id`, `display: "standalone"`, `background_color`, `theme_color`.
3. Icons: 192 × 192 and 512 × 512 PNG (`"purpose": "any"`), and a 512 × 512 **maskable** one whose artwork stays inside the middle 80 % (Android crops it into circles and squircles).
4. iPhone ignores manifest icons: add `<link rel="apple-touch-icon" href="icon-180.png">` (180 × 180, no transparency).
5. Add `<meta name="theme-color">` so the status bar matches your app.

## Common mistakes

- A transparent iPhone icon (iPhone fills it with black).
- Logo too close to the edge of the maskable icon, so it gets cut.
- A long `short_name` that gets cut to "My Gre…".

## Test it yourself

- Chrome DevTools → Application → Manifest: no errors, every icon shows.
- https://maskable.app to preview your maskable icon.
- Add it to the home screen on both phones.

---

[← All requirements](../requirements.md#must-have) · [Next: 05 · A service worker →](05-offline.md)
