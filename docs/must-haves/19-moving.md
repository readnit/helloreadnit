# 19 · Tells people when it moves to a new address

**The rule:** If your app changes address (say, from `yourapp.web.app` to `yourapp.com`), the old address tells
everyone, inside the app: that it has moved, the new address, a button to open it, and how to put the app on the
home screen again from there. The old address stays online for at least 90 days.

**How we check it:** When you tell us about a move, we open the old address, installed and in a browser, and look
for the "This app has moved" notice and a working button. We check again before the 90 days are over.

**In the starter:** Readnit's `update.js` (already in `index.html`) shows the notice. There is nothing to build.

## Why it matters

An installed web app is tied to the address it was installed from. It can't follow you to a new one: the icon on
someone's phone keeps opening the old address, and whatever the app saved on that phone stays there. If the old
address just goes dark, everyone who installed your app is left with an icon that opens nothing, and no idea where
you went.

## How to do it

1. Put the app online at the new address first, and check it works there.
2. **Keep the old address online**, with the update helper still in its page
   ([requirement 06](06-updates.md)).
3. In Readnit, go to **My apps → Moved to a new address** and enter the new one. Once Readnit approves it, your
   store link switches over, and everyone opening the old address sees "This app has moved" with the new address
   and the steps to add it to the home screen again.
4. To show the notice right away, without waiting for approval, add the new address to the helper's script tag:
   ```html
   <script src="https://readnit.com/sdk/update.js" data-moved-to="https://yourapp.com" defer></script>
   ```
5. Keep the old address online for at least 90 days. Put a reminder in your calendar for the day you may switch
   it off.

If people sign in to your app, their account comes with them. Anything your app kept only on the phone (drafts,
settings, offline copies) does not, so say so in your "What's new" notes ([requirement 18](18-whats-new.md)) and,
if it matters, give people a way to export it before the move.

## Common mistakes

- Switching the old address off the day the new one goes live.
- Replacing the old app with a server redirect: installed copies are sent out to the browser with no explanation,
  and nobody learns how to install the app again.
- Taking the update helper out of the old address, so the notice never shows.
- Letting the old domain expire while people still have the icon (someone else can buy it).
- Moving without telling Readnit, so the store keeps sending people to the old address.

## Test it yourself

1. Install the app from the old address on a phone.
2. Add `data-moved-to` with your new address and release.
3. Open the installed app: the notice appears, the button opens the new address, and the steps match your phone.
4. Follow the steps and install from the new address. Delete the old icon.

Closing an app for good has its own notice. Full guide: [updates.md](../updates.md#moving-or-closing-your-app-required).

---

[← All requirements](../requirements.md#must-have)
