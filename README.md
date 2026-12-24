# Hello Readnit

The starter app for [Readnit](https://readnit.com), the store for web apps.
Copy it, replace the notes app with yours, and you already meet everything Readnit asks for.

**Live demo:** https://helloreadnit.web.app

## Guides

| Guide | What's in it |
|---|---|
| [Requirements](docs/requirements.md) | What every app on Readnit needs, how we check it, and what isn't allowed. |
| [Speed](docs/speed.md) | How Readnit rates speed (ϟ 𓃹 𓆉), where the score comes from, and the fixes that matter most. |
| [Rewards for sharing](docs/sharing-rewards.md) | Recommended: pay your users for bringing friends who stay, with Readnit checking every code. |
| [Updates](docs/updates.md) | Keeping your app up to date on people's phones, versions and "What's new". |
| [Listing](docs/listing.md) | The submit form, age rating and content notes, screenshots, review, and running your listing once it's live. |
| [Checklist](docs/checklist.md) | Everything to tick off before you submit. |

## What's inside

| File | What it does |
|---|---|
| `index.html` | The page. Loads one small stylesheet and two scripts, nothing that blocks the first paint. |
| `app.js` | The app itself (a tiny notes list). Replace it with yours. Holds `VERSION`. |
| `style.css` | Mobile-first styles with light and dark mode. Inputs are 16px so iPhone doesn't zoom in. |
| `manifest.webmanifest` | Name, colours and icons, so the app can be added to the home screen. |
| `icons/` | 192, 512 and maskable 512 PNGs for Android, 180 PNG for iPhone, and an SVG. |
| `sw.js` | Service worker: newest files first, cached copy when offline. |
| `readnit.com/sdk/update.js` | One script line in `index.html`: shows "New version available · Update" on people's phones when you release, adds pull to refresh on the home screen, and shows "What's new" after an update. |
| `versions.json` | What changed in each version, newest first, in plain words. The update helper shows it once after people update. |

## What Readnit asks for (all done here)

- **HTTPS link** that opens and works on a phone.
- **Installable:** a web manifest and icons (192, 512 and a maskable one), plus `apple-touch-icon` for iPhone.
- **Update button (required, not optional):** a service worker plus the update helper, so people see "New version available · Update" and get the new version with one tap. Apps without it are not accepted. A web app on the home screen has no app store to update it, and an iPhone often just wakes the app from memory, so without this people can stay on an old version.
- **"What's new" after every update (required):** `versions.json` holds a few plain lines per version; the first time someone opens the app after updating, they see what changed, once. See [requirement 18](docs/must-haves/18-whats-new.md).
- **Moving to a new address (required):** the old address tells everyone where the app went and how to install it again, and stays online for 90 days. The update helper shows the notice. See [requirement 19](docs/must-haves/19-moving.md).
- **2-second launch screen (required):** every time the app opens, your icon builds itself and your name rises under it, for 2 seconds while it loads behind it. Already in the starter's `index.html`. See [requirement 20](docs/must-haves/20-launch-screen.md).
- **Pull down to refresh (required):** at the top of any screen, pulling down refreshes it, also when the app is opened from the home screen. One line, already in the starter. See [requirement 21](docs/must-haves/21-pull-to-refresh.md).
- **Emails about policy changes (required if people have accounts):** when your terms or privacy policy change, everyone with an account gets an email saying what changed. See [requirement 22](docs/must-haves/22-policy-emails.md).
- **Rewards for sharing (recommended):** put money on sharing and your users get paid when friends they invite really use your app. One script line and a database rule. See [docs/sharing-rewards.md](docs/sharing-rewards.md).
- **Fast on phones:** Readnit shows every app's speed on its page: ϟ very fast (90+), 𓃹 fast (50 to 89), 𓆉 slow (under 50), measured with Google PageSpeed. This starter scores 100. See [docs/speed.md](docs/speed.md).
- **4 to 8 screenshots** from a phone when you submit.

## Make it yours

1. Click **Use this template** on GitHub (or download the files).
2. Change the name, colours and description in `manifest.webmanifest` and `index.html`, and swap the icons in `icons/`.
3. Write your app in `app.js` (and `index.html` / `style.css`).
4. Every release: bump `VERSION` in `app.js`, `app-version` in `index.html` **and** `CACHE` in `sw.js` (changing `CACHE` is how phones notice there's a new version), and add the version at the top of `versions.json` with what changed.

## Try it on your computer

```bash
npx serve .
```

Then open the address it prints. Service workers need `https://` or `localhost`.

## Put it online

Any static host works: Firebase Hosting, Netlify, Cloudflare Pages, GitHub Pages.
For Firebase Hosting:

```bash
npm i -g firebase-tools
firebase login
firebase init hosting      # public directory: .   single-page app: yes
firebase deploy --only hosting
```

## Put it on Readnit

1. Open a developer account at https://readnit.com/submit (one-time fee).
2. Send your app's link, 4 to 8 phone screenshots, a short description, and confirm it shows the update button (required).
3. After a person reviews it (usually within 7 days), it goes live. Post your version notes in **My apps → Post an update** whenever you release.

## License

This starter is released under the [MIT License](LICENSE). In short:

- **You can** use, copy, change and publish it, in free or paid apps, personal or commercial, and you don't have to share your own code.
- **The one condition:** keep the copyright and license notice (the `LICENSE` file) in your copy of the starter code.
- **No warranty:** it's provided as is. Readnit isn't responsible for apps built from it.
- **Not included:** the Readnit name, logo and butterfly are trademarks of Readnit and aren't covered by this license. Please don't use them in a way that suggests your app is made or endorsed by Readnit.
