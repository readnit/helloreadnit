# 02 · Built for phones

**The rule:** Fits a 360 px wide screen, no sideways scrolling, easy to tap, inputs 16 px or more.

**How we check it:** We use every main screen on a phone, in portrait.

**In the starter:** `style.css`, and the viewport tag in `index.html`.

## Why it matters

Almost everyone on Readnit is on a phone. If they have to pinch, zoom or scroll sideways, they leave.

## How to do it

1. Add `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
2. Design for 360 px wide first, then let it grow. Use `max-width` and flexible layouts, not fixed pixel widths.
3. Make anything tappable at least **44 × 44 px**, with space between buttons.
4. Text inputs at **16 px** or more: smaller makes iPhone zoom in when people type.
5. Respect the notch and home bar with `env(safe-area-inset-*)` padding.
6. Use the phone's keyboard types: `type="email"`, `inputmode="numeric"`, `autocomplete`.

## Common mistakes

- A table or image wider than the screen.
- Hover-only menus (phones can't hover).
- Buttons stuck under the iPhone home bar.

## Test it yourself

- Chrome DevTools → device toolbar → 360 × 740: nothing scrolls sideways.
- On a real iPhone, tap into every input: the page doesn't zoom.

---

[← All requirements](../requirements.md#must-have) · [Next: 03 · Works on iPhone and Android →](03-browsers.md)
