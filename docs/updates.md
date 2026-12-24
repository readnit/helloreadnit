# Keeping your app up to date on people's phones

A web app on the home screen has **no app store** to update it. Each time it really opens, it asks your server for
the newest files. But phones (iPhone above all) often don't really reopen it: they **wake it from memory**, and the
version people last loaded stays on screen, sometimes for days. That's why Readnit requires every app to update itself.

> **Required, not optional:** your app must show an update button ("New version available · Update") whenever you
> publish a new version, so one tap brings people the new version without closing and reopening the app.
> Apps without it are not accepted on Readnit and can be removed.

## The three pieces

### 1. A service worker that fetches the newest files first

`sw.js` in this starter uses **network first, cache as backup**: online, people always get your newest files;
offline, they get the last copy.

```js
const CACHE = "helloreadnit-1.0.0";   // change on EVERY release
```

Changing `CACHE` changes the file's bytes. The browser compares `sw.js` byte by byte, so this is what tells phones
"there's a new version". `skipWaiting()` + `clients.claim()` let the new version take over straight away.

### 2. Checking when the app comes back to the front

Waking from memory doesn't re-check anything, so ask explicitly:

```js
navigator.serviceWorker.register("./sw.js").then(reg => {
  document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update(); });
  setInterval(() => reg.update(), 30 * 60 * 1000);
});
```

### 3. Telling people, and letting them update with one tap

When the new service worker takes over (`controllerchange`), show a small "New version available · Update" bar.
Tapping it reloads the page. Don't reload by yourself while someone is typing.

### The easy way: Readnit's update helper

One line does pieces 2 and 3 for you (this starter already has it):

```html
<script src="https://readnit.com/sdk/update.js" defer></script>
```

It checks for a new version whenever the app comes back to the front and every 30 minutes, and shows the bar in
English, Portuguese or Spanish (following the phone's language). It sends no data anywhere.
Without a service worker, it falls back to reloading the page after 6 hours in the background.

## Pull to refresh

In a browser tab, people pull the page down to reload it. **Once your app is on the home screen, that's gone**:
there's no browser around it, and on iPhone nothing happens at all when you pull. People expect it, so give it back
(**required**, part of [requirement 06](must-haves/06-updates.md)).

- **With Readnit's update helper** (the line above): it's on automatically when your app runs from the home screen.
  At the top of the page, pull down: a ↻ circle follows your finger; let go past the line and the page reloads,
  which also picks up any new version.
- **Already have your own** (for example a feed with its own refresh)? Turn ours off:
  `<script src="https://readnit.com/sdk/update.js" data-pull="off" defer></script>`
- **Already have your own update bar** and only want our pull to refresh? Use
  `<script src="https://readnit.com/sdk/update.js" data-bar="off" defer></script>`
- Want the Update button in your brand colour? Add `data-color`, for example:
  `<script src="https://readnit.com/sdk/update.js" data-color="#E5283C" defer></script>`
- **A part of your page shouldn't trigger it** (a map, a drawing canvas, a carousel)? Add `data-no-pull` to it.
- **Doing it yourself:** listen for `touchstart` / `touchmove` / `touchend` (passive), only start when
  `scrollY === 0`, ignore inputs, show an indicator that follows the pull, and reload when it passes about 70 px.
  Only enable it when installed: `matchMedia("(display-mode: standalone)").matches || navigator.standalone`.

## Versions and "What's new"

Every Readnit app page has a **What's new** section with your version history.

- Give each release a version (this starter keeps it in `VERSION` in `app.js` and shows it in the footer).
- **Required: tell people inside your app, too.** Add an entry at the top of `versions.json` (same number as
  `app-version`, a date, and a few plain lines). The update helper reads it and, the first time someone opens the
  app after updating, shows "What's new in <your app>" once. Full rule and options:
  [requirement 18](must-haves/18-whats-new.md).
- After you release, post it in Readnit: **My apps → Post an update**. Pick what changed: **App update**,
  **Terms of use changed** or **Privacy policy changed**. Write one change per line, in plain words
  ("Photos load faster", not "refactored image pipeline"). Version: up to 20 characters. Notes: up to 800.
- Changed your terms or privacy policy? **Required:** email everyone with an account ([requirement 22](must-haves/22-policy-emails.md)), and post it here too.

## Release checklist

1. Bump `VERSION` in `app.js` and `app-version` in `index.html`.
2. Add the new version at the top of `versions.json`, with what changed in plain words.
3. Change `CACHE` in `sw.js` (for example to the new version or the date).
4. Deploy.
5. Post the update in Readnit → My apps.

## Tell Readnit about every release

Readnit requires your app's page to declare its version ([requirement 17](must-haves/17-version.md)):

```html
<meta name="app-version" content="1.4.0">
```

Keep one number everywhere: this tag, the version shown in your app, and `CACHE` in `sw.js`. Every time you
release, raise it and post the update on Readnit (My apps → **Post an update**) with the same version and what
changed. Readnit reads your version every 6 hours: a new version with no update posted shows a reminder in My apps,
and your speed is measured again after every update.


## Moving or closing your app (required)

Both are required on Readnit: people who installed your app must always be told. Apps that move or close without
notice can be removed and the account suspended.

### Moving to a new address

Going from a free address (like `yourapp.web.app`) to your own domain? Keep the old address online, then in Readnit go to
**My apps → Moved to a new address** and enter the new one. Once Readnit approves it, your store link switches over and
anyone who installed the old address sees "This app has moved", with the new address and the steps to add it to the
home screen again. This works through the update helper (`readnit.com/sdk/update.js`), so keep it on the old address.
You can also show it right away by adding `data-moved-to="https://your.new.address"` to the update helper's script tag.

Keep the old address online for at least 90 days. This is [requirement 19](must-haves/19-moving.md).

### Closing your app

Keep the address online for at least 30 days and add `data-closed` to the update helper's script tag, with an optional
message: `<script src="https://readnit.com/sdk/update.js" data-closed="Thanks for 2 great years!" defer></script>`.
People who open it see "This app has closed". Then tell Readnit so the listing comes down.
