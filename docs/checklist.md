# Before you submit: checklist

Copy this into your notes and tick it off.

**Works**
- [ ] Opens over `https://` on a phone, with no errors in the console.
- [ ] Every main screen works on a 360 px wide phone, with no sideways scrolling.
- [ ] Text inputs are at least 16 px (or iPhone zooms in).
- [ ] Does what your description says.

**Installable**
- [ ] `manifest.webmanifest` with `name`, `short_name`, `start_url`, `display: "standalone"`, `theme_color`.
- [ ] Icons: 192 px, 512 px, and a 512 px `"purpose": "maskable"` one (keep the art inside the middle 80%).
- [ ] `<link rel="apple-touch-icon" href="icon-180.png">` for iPhone.
- [ ] Added it to a home screen on Android and iPhone: right name, right icon, opens full screen.
- [ ] `<script src="https://readnit.com/sdk/install.js" defer></script>`, or your own "save to home screen" prompt: opened in a phone's browser, people see how to save the app (an Install button on Android when the browser offers one, the Share → Add to Home Screen steps on iPhone); never on computers, never inside the saved app.

**Updates itself**
- [ ] A service worker, with a name/version (`CACHE`) you change on every release.
- [ ] `<script src="https://readnit.com/sdk/update.js" defer></script>`, or your own "New version · Update" bar and pull to refresh (both required).
- [ ] Tested: deploy a change, bring the installed app back to the front, see the bar, tap it, get the new version.

**Fast**
- [ ] The 2-second launch screen (icon builds itself, name rises, no loading bar) shows every time the app opens, while it loads behind it ([requirement 20](must-haves/20-launch-screen.md)).
- [ ] Pulling down at the top of a screen refreshes it, also from the home screen ([requirement 21](must-haves/21-pull-to-refresh.md)).
- [ ] [PageSpeed](https://pagespeed.web.dev) on **Mobile**: aim for **90+** (ϟ). Under 50 shows 𓆉 slow.

**Grow (recommended)**
- [ ] Rewards for sharing: `readnit.com/sdk/share.js`, the `readnit_share` rule and a bounty on Speaknit ([how](sharing-rewards.md)).

**Safe and honest**
- [ ] Clean on [Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) and [VirusTotal](https://www.virustotal.com).
- [ ] A privacy note if you collect anything about people.
- [ ] If people have accounts: a way to email all of them when your terms or privacy policy change ([requirement 22](must-haves/22-policy-emails.md)).
- [ ] Your name in the app and a **Support** button (menu, account or settings) that opens a contact form or an email you read ([requirement 12](must-haves/12-contact.md)).
- [ ] Nothing illegal, adult, scammy or copied.

**Listing**
- [ ] Name (60 characters max) and a plain-words description (280 max).
- [ ] 4 to 8 phone screenshots, with sample data, not real people's.
- [ ] `<meta name="app-version" content="1.0.0">` on your app's page ([requirement 17](must-haves/17-version.md)), the same number as `CACHE`, and shown at the bottom of the sign-in, main and account screens.
- [ ] `versions.json` with an entry for this version, newest first, in plain words; after an update the app shows "What's new" once ([requirement 18](must-haves/18-whats-new.md)).
- [ ] If the app ever changes address: the old one keeps the update helper, shows "This app has moved" and stays online for 90 days ([requirement 19](must-haves/19-moving.md)).
- [ ] After every release: raise the version and post it in **My apps → Post an update**.
