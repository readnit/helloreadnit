# Rewards for sharing (recommended)

Let the people who use your app bring their friends, and pay them for it. You put money on it; Readnit does the
checking. When a friend joins through someone's code and really uses your app, the person who shared it is paid.

Recommended for every app on Readnit: it's the cheapest way to grow, because you only pay for real people who
stay, never for clicks or sign-ups.

## How it works

1. **You put money on sharing.** In [Speaknit](https://speaknit.web.app), sign in with the same email as your
   Readnit developer account, pick your app and create a bounty: how much each new person is worth (from R$ 0,20)
   and the total you want to spend (from R$ 10). Pay it with Pix, card or boleto. It goes live once paid.
2. **People get a code.** Anyone can join Speaknit and get their own 6-letter code and a link to your app
   (`?ref=CODE`) to send to friends.
3. **New people enter the code.** Right after a brand-new account signs in to your app for the first time, your app
   asks once: "Did someone invite you? Enter their code". Through a link, the code is already filled in. It only
   asks while your app has money on sharing; otherwise nothing ever shows.
4. **Readnit checks, then pays.** The person who shared is paid only when the new person uses your app on
   3 different days within a week. Before that, every code is checked: brand-new account, real code, not your
   own code, money left on your bounty. Each person can be credited at most 50 times a day, and any account that
   looks older than the code is held for the Readnit team to check.

That's what keeps bots out: a fake account that signs in and leaves earns nothing.

## How to add it (5 minutes)

**1. One script line** in your `index.html`:

```html
<script src="https://readnit.com/sdk/share.js" defer></script>
```

**2. Start it after sign-in** (Firebase's modular SDK, the same one the starter uses):

```js
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

onAuthStateChanged(auth, user => {
  if (user && window.ReadnitShare)
    ReadnitShare.start({ app: "YOUR-READNIT-APP-ID", user, db, fs: { doc, getDoc, setDoc, updateDoc, serverTimestamp } });
});
```

It also notes each day the person opens your app (once a day, up to 14 days); that's how the 3 days are counted.

**3. Let your database keep the note** (add to `firestore.rules`). People can only write their own note, add
today once a day, and never change the code afterwards:

```
match /readnit_share/{uid} {
  function today() { return int(request.time.toMillis() / 86400000); }
  allow read: if request.auth != null && request.auth.uid == uid;
  allow create: if request.auth != null && request.auth.uid == uid
    && request.resource.data.keys().hasOnly(['code','app','at','days'])
    && request.resource.data.code is string && request.resource.data.code.matches('^[a-z0-9]{6}$')
    && request.resource.data.app == 'YOUR-READNIT-APP-ID'
    && request.resource.data.at == request.time && request.resource.data.days == [today()];
  allow update: if request.auth != null && request.auth.uid == uid
    && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['days'])
    && resource.data.days.size() < 14 && !(today() in resource.data.days)
    && request.resource.data.days == resource.data.days.concat([today()]);
}
```

**4. Give Readnit a read-only key.** In your Firebase project: Google Cloud console → IAM → Service accounts →
create one with the **Cloud Datastore Viewer** role only (it can read, never change anything) and make a JSON key.
Ask the Readnit team to switch rewards on for your app; they'll tell you how to hand the key over privately. Never
post it in your repository, an email or a chat. Readnit reads your `readnit_share` notes every 30 minutes with it.

**5. Optional: a "Share and earn" button** anywhere in your app:

```js
location.href = ReadnitShare.earnLink("YOUR-READNIT-APP-ID");   // opens Speaknit, where people get their code
```

## Good to know

- Brazil first: rewards are in reais and paid by Pix.
- Your bounty pays only for people who meet the goal. Money left when you stop the bounty is yours.
- Your users see the code box once, as a sheet they can skip, and only on their first sign-in.
