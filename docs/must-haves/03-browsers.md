# 03 · Works on iPhone and Android

**The rule:** Works in Safari on iPhone and Chrome on Android, including when added to the home screen.

**How we check it:** We test on both, in the browser and installed on the home screen.

**In the starter:** Plain HTML, CSS and JavaScript, no browser-specific features.

## Why it matters

About half of phones are iPhones, and on iPhone every browser uses Safari's engine. Something that works in Chrome on your computer can fail on an iPhone.

## How to do it

1. Test in Safari on an iPhone (or Xcode's iOS Simulator) and Chrome on an Android phone.
2. Check every feature you use on https://caniuse.com and provide a fallback when Safari lacks it.
3. Test the **installed** version too: home-screen apps on iPhone have their own storage, no browser bar, and open popups differently.
4. Open sign-in popups straight from the tap (iPhone blocks popups opened after a delay).

## Common mistakes

- Only testing in desktop Chrome.
- Sign-in that works in the browser but not from the home screen.
- Using a brand-new browser feature with no fallback.

## Test it yourself

- Do your main task end to end on an iPhone and an Android phone, in the browser and from the home screen.

---

[← All requirements](../requirements.md#must-have) · [Next: 04 · Installable on the home screen →](04-installable.md)
