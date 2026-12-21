# 17 · Shows its version at the bottom, and every release is posted on Readnit

**The rule:** Your app's page declares its version number, your app shows that number at the bottom of its screens,
and every time it changes you post the update on Readnit (My apps → Post an update), so people see what's new.

**How we check it:** Readnit reads your version every 6 hours. When it changes and no update was posted, My apps
reminds you to post one, and your app's speed is measured again. Apps that keep releasing without posting may be
reviewed again.

**In the starter:** `<meta name="app-version" content="1.0.0">` in `index.html`, the same number as `VERSION` in
`app.js` and `CACHE` in `sw.js`.

## The standard (so Readnit can always check it)

Readnit must be able to read your version at any moment, exactly as your users get it:

- **In the page itself.** The `app-version` meta tag is in the HTML your server sends for the link you gave Readnit,
  not added later by JavaScript and not only on another page.
- **Always reachable.** That page answers a plain request (no login, no captcha, no blocking of bots or other
  countries for that page). Your app can require sign-in after it loads; the tag must still be in the first HTML.
- **The same for everyone.** Readnit's checker gets the same page and version as your users. Showing Readnit a
  different page or version than people get is cheating, and the app is removed.
- **Only goes up.** Every release gets a new, higher number (`1.4.0` → `1.4.1`); a number is never reused and never
  goes back down. Raising it without releasing anything is not allowed either.
- **Never removed.** Once your app has the tag, it keeps it. If it disappears, goes backwards or keeps changing
  without updates posted, your app goes back to review and can be hidden until it's fixed.

## Why it matters

People install your app from Readnit and trust what its page says. If the app changes quietly, "What's new" is wrong,
the speed symbol may be out of date, and nobody knows why something moved. A version number makes every release
visible, for us and for your users.

## How to do it

1. Add one line inside `<head>` of your app's main page (the link you gave Readnit):
   ```html
   <meta name="app-version" content="1.4.0">
   ```
2. Show the version at the bottom of your app's screens, in small quiet text (for example "My App · Version 1.4.0"):
   on the sign-in screen, the main screens and the account or settings screen. People and support need to see at a
   glance which version is open, without digging through menus.
3. Use one number everywhere: this meta tag, the version shown at the bottom, and the `CACHE` name in your service
   worker (`myapp-1.4.0`).
4. On every release, raise it (1.4.0 → 1.4.1 for fixes, 1.5.0 for new features, 2.0.0 for big changes).
5. Then open Readnit → My apps → **Post an update**, with the same version and a line per change, in plain words.

## Common mistakes

- Changing the app but not the number, or changing the number but not posting the update.
- A different number in each place (meta, screen, service worker).
- The version hidden deep in a menu instead of shown at the bottom of the screens.
- Putting the meta tag on another page instead of the one people open.

## Test it yourself

- Open your app, View Source, and search for `app-version`: you should see your current number.
- Scroll to the bottom of the sign-in screen and the main screens: the same number is there.
- After a release, check My apps on Readnit: your new version is the latest in "What's new".

Full guide: [updates.md](../updates.md#tell-readnit-about-every-release).

---

[← All requirements](../requirements.md#must-have) · [Next: 18 · Tells people what's new →](18-whats-new.md)
