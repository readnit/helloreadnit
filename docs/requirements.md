# What every app on Readnit needs

Readnit lists **web apps**: sites that run in the browser and can be added to a phone's home screen.
A person reviews every app before it goes live (usually within 7 days). These are the things we check.

## Must have

Tap a number for the full guide: why it matters, how to do it, common mistakes, and how to test it.

| # | Requirement | How we check it |
|---|---|---|
| [01](must-haves/01-https.md) | [**A secure link (HTTPS)**](must-haves/01-https.md): Opens over `https://` with a valid certificate, on your own domain or a known host. | We open the link on a phone. `http://`, certificate warnings and "Not secure" pages are rejected. |
| [02](must-haves/02-phone.md) | [**Built for phones**](must-haves/02-phone.md): Fits a 360 px wide screen, no sideways scrolling, easy to tap, inputs 16 px or more. | We use every main screen on a phone, in portrait. |
| [03](must-haves/03-browsers.md) | [**Works on iPhone and Android**](must-haves/03-browsers.md): Works in Safari on iPhone and Chrome on Android, including when added to the home screen. | We test on both, in the browser and installed on the home screen. |
| [04](must-haves/04-installable.md) | [**Installable on the home screen, and says so**](must-haves/04-installable.md): A web app manifest and icons (192, 512 and a maskable 512), plus an `apple-touch-icon` for iPhone. People who open it in a phone's browser are shown how to save it to their home screen (never on computers, never once it's saved). | We add it to the home screen on Android and iPhone: right name, right icon, opens full screen. We open it in Safari and Chrome on a phone and check the "save to home screen" steps show (Readnit's `install.js` does it). |
| [05](must-haves/05-offline.md) | [**A service worker**](must-haves/05-offline.md): Registers a service worker that serves the newest files online and a saved copy offline. | DevTools → Application → Service workers: one is active for your app. |
| [06](must-haves/06-updates.md) | [**Updates itself on people's phones**](must-haves/06-updates.md): Checks for a new version when the app comes back to the front, shows "New version · Update" with a one-tap update, and has pull to refresh once installed. | We install it, release a change, and check the update bar and pull to refresh (Readnit's `update.js` does both). |
| [07](must-haves/07-complete.md) | [**Complete and does what it says**](must-haves/07-complete.md): Finished, working, and exactly what the name, description and screenshots promise. | We use it like a new person would, following your description. |
| [08](must-haves/08-review-access.md) | [**We can try it**](must-haves/08-review-access.md): If the app needs an account, sign-up is open or you give us a test login; nothing is behind an invite or a payment we can't make. | We sign up or use your test login and reach the main features. |
| [09](must-haves/09-security.md) | [**Safe and secure**](must-haves/09-security.md): Clean on Google Safe Browsing and VirusTotal; no malware, hidden downloads or redirects; your data locked down. | We run your link through Google Safe Browsing and VirusTotal, and look at what the page loads. |
| [10](must-haves/10-content.md) | [**Allowed content only**](must-haves/10-content.md): Nothing on the "Not allowed" list: harm to children, adult content, illegal goods, scams, malware, hate, copied work. | We read and use the app, including what people can post in it. |
| [11](must-haves/11-privacy.md) | [**A privacy policy (and terms, if people sign in, pay, post or chat)**](must-haves/11-privacy.md): Every app has a privacy policy at a public https link. Apps with accounts, purchases, posts or chat also have terms of use. **If people can post content, the terms must say that sexual or adult content isn't allowed and is removed on sight** — Readnit's apps share one payment processor, and adult content on any of them puts every app's payments at risk. Both links go in the submit form. | We open both links from your submission and check they match the app; where people can post, we check the terms spell out the no-adult-content rule. |
| [12](must-haves/12-contact.md) | [**Who's behind it, and a Support button**](must-haves/12-contact.md): Your name or studio, and a Support button inside the app (menu, account or settings) that opens a contact form or an email you read. A contact only in your terms or privacy text doesn't count. | We find the Support button within two taps of the main screen and send a test message. |
| [13](must-haves/13-listing.md) | [**An honest listing**](must-haves/13-listing.md): Name up to 60 characters, a plain description up to 280, an icon, and 4 to 8 real phone screenshots. | Your listing matches the app; screenshots are from the app, on a phone, with sample data. |
| [14](must-haves/14-stable.md) | [**Stays the same app**](must-haves/14-stable.md): The link keeps pointing at the app we approved; big changes are posted as updates. | We re-check listed apps regularly, because a website can change after approval. |
| [15](must-haves/15-speed.md) | [**Reasonably fast**](must-haves/15-speed.md): Loads on a phone in a few seconds. Your speed shows on your page: aim for ϟ (90+). | Readnit measures it with Google PageSpeed when you submit, after every update, and once a month. |
| [16](must-haves/16-age-rating.md) | [**The right age rating**](must-haves/16-age-rating.md): Say who your app is for (Everyone, 12+, 16+ or 18+) and what in it needs care: chats with strangers, violence, alcohol, purchases, location. | We compare your rating with what we see in the app, including what people can post. |
| [17](must-haves/17-version.md) | [**Shows its version at the bottom, and every release is posted on Readnit**](must-haves/17-version.md): `<meta name="app-version" content="1.4.0">` in the HTML of your app's page and the same number shown at the bottom of the app's screens, the same for everyone, only ever going up; each time it changes, post the update in My apps. | We read your version every 6 hours, as your users get it; a new version with no update posted gets a reminder in My apps, and a missing tag, a version going backwards or a different page for Readnit sends the app back to review. |
| [18](must-haves/18-whats-new.md) | [**Tells people what's new after every update**](must-haves/18-whats-new.md): A `versions.json` file with a few plain lines per version; the first time someone opens the app after updating, it shows "What's new" once. | We install it, you release a version, we tap Update and look for the window. |
| [19](must-haves/19-moving.md) | [**Tells people when it moves to a new address**](must-haves/19-moving.md): If the address changes, the old one shows "This app has moved" inside the app, with the new address and how to install it again, and stays online for at least 90 days. | When you tell us about a move, we open the old address, installed and in a browser, and look for the notice and a working button. |
| [20](must-haves/20-launch-screen.md) | [**Opens with a 2-second launch screen**](must-haves/20-launch-screen.md): Every time it opens, your icon builds itself and your name rises under it, on your background colour, for 2 seconds, while the app loads behind it. | We open it from the home screen and in a browser and time it: about 2 seconds, then a short fade; not shown again inside the app. |
| [21](must-haves/21-pull-to-refresh.md) | [**Pull down to refresh**](must-haves/21-pull-to-refresh.md): At the top of any screen, pulling down and letting go refreshes it, with a small spinning circle, also when opened from the home screen. | We open it from a phone's home screen and pull down at the top of the main screens: the content refreshes, and nothing fires mid-page or inside an open sheet. |
| [22](must-haves/22-policy-emails.md) | [**Emails people when your terms or privacy policy change**](must-haves/22-policy-emails.md): Everyone with an account gets an email saying what changed, when it starts and where to read it; at least 15 days ahead when it affects their data, money or rights. Apps without accounts say it in "What's new". | We may ask how your app emails its users; when you post a terms or privacy change, we look for the email in our test account. |

## Strongly recommended

None of these block your review, but they decide how people rate you, how your app shows up on Readnit, and how
much trouble you'll have later.

### Quality

- **Works offline**, at least the first screen and anything people saved. The service worker in this starter does that.
- **Fast on phones.** Every app page shows its speed (ϟ very fast, 𓃹 fast, 𓆉 slow). Aim for 90+. See [speed.md](speed.md).
- **Follows the phone's look**: dark mode with `prefers-color-scheme`, safe areas on phones with a notch
  (`env(safe-area-inset-*)`), and the phone's text size.
- **Accessible**: real buttons and labels (`<button>`, `aria-label`), enough colour contrast, nothing that only works by hovering.
- **Clear errors**: when something fails (no connection, wrong input), say what happened and what to do, in plain words.

### Privacy and data

- **A privacy policy** for every app, at a public https link (you give it when you submit), and linked from your app.
  Even if you collect nothing, say so. If you collect anything about people (accounts, emails, location,
  photos, messages, payments, analytics), say what you collect, why, who you share it with, how long you keep it,
  and how people can delete it.
- **Collect only what you need**, and keep it safe: HTTPS everywhere, no passwords or keys in your code,
  access rules on your database (for example Firestore security rules), no open storage buckets.
- **Ask before you use** the camera, microphone, location or notifications, at the moment it's needed, saying why.
- **Data protection laws apply to you**, not just to big companies. If your users are in Brazil, that's the LGPD;
  in the EU, the GDPR; in California, the CCPA. People must be able to see, correct and delete their data.
- **Tell people quickly** if their data leaks.

### Terms and honesty

- **Terms of use** if people create accounts, post content, chat with each other, or pay you, at a public https link
  (you give it when you submit).
- **Say who you are**: a name or studio and a way to contact you, in the app.
- **Price clearly**: if anything costs money, say how much before people pay; no hidden subscriptions.
  Payments must go through a real payment provider.
- **Ads, if any**, must be clearly ads, must not cover the content, and must not trick people into tapping.
- **Post your changes**: when you change your terms or privacy policy, post it in **My apps → Post an update**,
  besides the email to everyone with an account ([requirement 22](must-haves/22-policy-emails.md)).

### People under 18

- If young people might use your app, be extra careful: no contact with strangers without protection, no
  location sharing, no collecting their data without a parent's consent where the law requires it.

## Not allowed

Readnit does not list, and will remove, apps that do or enable any of the following. "Enable" counts: an app that
exists to help people do these things is treated the same as one that does them.

### Harm to children
- Any content that sexualises, exploits or endangers minors, or helps anyone contact minors for those purposes.
  **This is removed immediately, the creator's account is closed, and it is reported to the authorities.**

### Sexual and adult content
- Pornography, nudity, sexual services, escort or "companion" services, or links to them.

### Illegal goods, services and activities
- Selling or arranging drugs, weapons, explosives, counterfeit goods, stolen data or accounts, fake documents.
- Gambling, betting and lotteries, including "free" ones that pay out prizes.
- Anything that breaks the law where the app or its users are.

### Fraud, scams and deception
- Phishing, fake login pages, apps that pretend to be a bank, a government, a brand or another person.
- Pyramid schemes, "get rich" schemes, fake investments, fake giveaways.
- Hiding what the app really does, or changing it after review into something else.

### Malware and abuse of the phone
- Viruses, cryptominers, spyware, hidden redirects, downloads of `.apk` / `.ipa` / executables.
- Tracking people, reading their data or using their device without telling them.
- Apps whose main purpose is to send people to a native app store.

### Hate, violence and harassment
- Attacking people for their race, ethnicity, nationality, religion, disability, sex, gender identity or sexual orientation.
- Threats, glorifying violence or terrorism, encouraging self-harm.
- Bullying, doxxing (publishing someone's private information), or apps built to harass a person.

### Other people's work
- Copying someone else's app, code, name, logo, brand, music, film or text without permission.
- Using "Readnit" or our butterfly in a way that suggests we made or endorse your app.

### Misleading listings
- Screenshots, names or descriptions that don't match the app; fake reviews; paying for or trading ratings.
- Real people's private data in screenshots.

## Responsibility, reports and enforcement

### You are responsible for your app

Apps on Readnit are made and run by their creators. **Each creator is responsible for their app**: its content,
what it does, how it treats its users and their data, and that it follows the law. Readnit lists apps; it does not
run them, and it is not responsible for what creators or their apps do. Readnit's [Terms of Use](https://readnit.com/terms) apply.

### How we filter

- **Before going live**, a person reviews every app: we use it on a phone, check its link with Google Safe Browsing
  and VirusTotal, and read what it does.
- **After going live**, we check every listed app again regularly, because a website can change after it's approved.
- **People report**: every app page has a **Report this app** button. We read every report, the most serious first.

### What happens when something breaks the rules

- We can **hide or remove an app**, or **close a creator's account**, at any time, without refunding fees for that app.
- We **keep a record** of what we found and what we did.
- **Illegal content is reported to the authorities.** Content that exploits children is always reported. Other crimes
  (fraud, threats, selling illegal goods) are reported to the police or the right authority where they happen.
- We **cooperate with valid legal requests** from courts and authorities.
