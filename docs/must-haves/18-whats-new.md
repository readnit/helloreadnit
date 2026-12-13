# 18 · Tells people what's new after every update

**The rule:** The first time someone opens your app after an update, the app itself tells them what changed: your
app's name, the version, the date and a short list in plain words, with one button to close it. It shows once per
version, and never to someone opening the app for the first time.

**How we check it:** We install your app, you release a version, we tap Update and look for the "What's new" window.
We also check that `versions.json` has the same number as your `app-version` tag ([requirement 17](17-version.md)).

**In the starter:** `versions.json` next to `index.html`. Readnit's `update.js` (already in `index.html`) reads it and
shows the window.

## Why it matters

A web app changes without anyone choosing to update it. When a button moves or a screen looks different and nobody
says why, people think something broke. Two or three plain lines turn "what happened?" into "oh, nice".

## How to do it

1. Keep the update helper in your page ([requirement 06](06-updates.md)):
   ```html
   <script src="https://readnit.com/sdk/update.js" data-name="My App" defer></script>
   ```
2. Put a `versions.json` file next to your app's page (the same folder as your manifest), **newest version first**:
   ```json
   [
     { "v": "1.5.0", "date": "2026-12-12", "notes": ["The map opens much faster", "Events can have up to 5 links"] },
     { "v": "1.4.0", "date": "2026-11-30", "notes": ["Dark mode"] }
   ]
   ```
3. On every release, add an entry at the top with the same number as `<meta name="app-version">`, then release as
   usual (raise the version, change `CACHE` in `sw.js`, deploy).
4. Write for the people who use your app: "Photos load faster", not "refactored image pipeline". One change per
   line, up to 8 lines, no internal names.

That's all. After someone taps **Update**, they see "What's new in My App" with the notes of every version they
skipped (up to three versions), and a button to close it.

### Options

- **More than one language:** `"notes": { "en": ["Faster map"], "pt": ["Mapa mais rápido"], "es": ["Mapa más rápido"] }`.
  People get their phone's language, or English.
- **Button in your colour:** `data-color="#E5283C"` on the script tag.
- **The file lives somewhere else:** `data-versions="/app/versions.json"`.
- **You already show your own "what's new" window:** add `data-news="off"`, and make sure yours follows the rule
  above (once per version, plain words, never on a first visit).

## Common mistakes

- A new `app-version` with no entry in `versions.json`: people update and see nothing.
- Notes written for developers ("bump deps", "fix #212").
- Showing the window on every visit, or to people who have just arrived.
- Newest version at the bottom of the file: it must be first.

## Test it yourself

1. Open your app once, so it remembers the current version.
2. Release a new version with a new entry in `versions.json`.
3. Come back to the app, tap **Update**: the window appears once. Reload: it doesn't come back.

Full guide: [updates.md](../updates.md#versions-and-whats-new).

---

[← All requirements](../requirements.md#must-have) · [Next: 19 · Tells people when it moves →](19-moving.md)
