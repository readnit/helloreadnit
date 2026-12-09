# 06 · Updates itself on people's phones

**The rule:** Checks for a new version when the app comes back to the front, shows "New version · Update" so people update with one tap, and has pull to refresh once installed on the home screen.

**How we check it:** We install your app, release a change, bring it back to the front and look for the update bar; then we pull down at the top of the page to reload. Readnit's `update.js` does both.

**In the starter:** `<script src="https://readnit.com/sdk/update.js" defer></script>` in `index.html`.

## Why it matters

There's no app store to update a web app, and phones often wake it from memory instead of reopening it, so people can stay on an old, broken version for days.

## How to do it

1. Easiest: add Readnit's update helper, one line (above). It handles the checks and shows "New version available · Update".
2. Pull to refresh comes with the helper. Doing it yourself? At the top of the page, pulling down past about 70 px and letting go reloads (see [updates.md](../updates.md#pull-to-refresh)).
3. Or do the update check yourself: call `registration.update()` on `visibilitychange` and every 30 minutes, and when `controllerchange` fires, show a bar with an Update button that reloads.
4. On every release, change `CACHE` in `sw.js`: that's how phones notice the new version.
5. Never reload by surprise while someone is typing.

## Common mistakes

- Forgetting to change `CACHE`, so phones never see the release.
- Reloading automatically and losing what people typed.

## Test it yourself

- Install the app, deploy a change, switch away and back: the update bar appears, and one tap shows the new version.

Full guide: [updates.md](../updates.md).

---

[← All requirements](../requirements.md#must-have) · [Next: 07 · Complete and does what it says →](07-complete.md)
