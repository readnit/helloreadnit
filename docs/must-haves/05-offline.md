# 05 · A service worker

**The rule:** Registers a service worker that serves the newest files online and a saved copy offline.

**How we check it:** DevTools → Application → Service workers: one is active for your app.

**In the starter:** `sw.js`, registered in `app.js`.

## Why it matters

A service worker is what makes an app open without a connection, and it's the piece that lets phones find out about new versions ([#06](06-updates.md)).

## How to do it

1. Put `sw.js` at the root of your app so it controls every page.
2. Use **network first** for your pages and code (people get updates), with the cached copy when offline.
3. Cache the app's shell on install: the HTML, CSS, JS, manifest and icons.
4. Give the cache a name you change on every release (`const CACHE = "myapp-1.4.0"`), and delete old caches on `activate`.
5. Show a friendly offline message instead of the browser's error page.

## Common mistakes

- **Cache first** for HTML and JS: people are stuck on the old version forever.
- Caching API responses with private data.
- A service worker at `/js/sw.js` that only controls `/js/`.

## Test it yourself

- DevTools → Network → Offline, then reload: the app still opens.

---

[← All requirements](../requirements.md#must-have) · [Next: 06 · Updates itself on people's phones →](06-updates.md)
