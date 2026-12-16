# 21 · Pull down to refresh

**The rule:** At the top of any screen, pulling down and letting go refreshes what's on it, like any phone app. A small
circle follows the finger and spins while it refreshes. It never fires in the middle of a page, inside a part that
scrolls on its own, or while a sheet or dialog is open.

**How we check it:** We save your app to a phone's home screen, open it from there and pull down at the top of the
main screens. The content must refresh, and the circle must appear and go away.

**In the starter:** one line in `index.html`, already there:

```html
<script src="https://readnit.com/sdk/pull.js" defer></script>
```

## Why it matters

Opened from the home screen, a web app has no browser around it, so nothing gives it pull to refresh for free. People
pull down anyway, out of habit. When nothing happens, the app feels stuck or broken.

## How to do it

1. Add the line above to your page.
2. **Refresh in place (recommended).** Give it your own function, so it reloads your data without reloading the whole
   page (and without showing the launch screen again):

   ```js
   window.readnitRefresh = async () => {
     await loadMyData();   // fetch again
     render();             // draw again
   };
   ```

   Without it, letting go reloads the page. It tells the launch screen to skip itself that once (it sets
   `sessionStorage` `rl-skip`), as long as your launch screen has the starter's check for it.
3. While a sheet or dialog is open, give it `aria-modal="true"` (or put the class `sheet-open` on `<body>`), so
   pulling inside it scrolls it instead of refreshing.
4. If you build your own instead, keep the same behaviour: only from the very top, a visible sign that it's working,
   and no flicker of the screen.
