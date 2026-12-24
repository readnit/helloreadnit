# 22 · Emails people when your terms or privacy policy change

**The rule:** When you change your terms of use or your privacy policy, everyone with an account gets an email saying
so, in plain words, with a link to the new version. Changes that affect people's data, money or rights are announced
at least 15 days before they start. Apps without accounts have no emails to write to, so they say it in "What's new"
([requirement 18](18-whats-new.md)).

**How we check it:** During review we may ask how your app emails its users. When you post "Terms of use changed" or
"Privacy policy changed" in My apps, we look for the email in the account we use to test your app.

**In the starter:** nothing to add. It has no accounts, so its changes go in `versions.json`.

## Why it matters

People agreed to the old text, not the new one. Nobody goes back to read a policy page to see if it moved, and a window
inside the app only reaches those who open it. An email reaches everyone, and stays as proof that you told them.

## How to do it

1. Put the date at the top of both pages ("Updated January 10, 2027") and keep the previous version, so you can show
   what changed.
2. Send one email to every account when the text changes. Send it from your server, never from the app: people's emails
   must not reach anyone else's phone. One message per person, never a list of addresses in To or Cc.
3. Keep it short:

   ```
   Subject: We're updating My App's privacy policy

   From January 25, 2027:
   - We keep your support messages, so we can answer you in the app.
   - We no longer keep your location.

   Read the new policy: https://myapp.com/privacy
   Don't agree? You can delete your account in Account > Delete my account.
   ```

4. Say what changed, when it starts, where to read it, and what people can do if they don't agree.
5. Write it in the person's language.
6. Keep a record of the date you sent it and which version it was about.
7. Post the change in **My apps → Post an update** too, as "Terms of use changed" or "Privacy policy changed".

Fixing a typo or a broken link doesn't need an email.

## Common mistakes

- "We've updated our policy", with no word on what changed.
- Changing the page first and telling people weeks later.
- Adding offers or news to it. This email is only about the change, and it goes to everyone, including people who
  turned off your other emails.
- Everyone's address in the To field.

## Test it yourself

- Change the date on a test copy, send the email to two test accounts, and check each one sees only its own address.
- The link opens the new text, on a phone, without signing in.

---

[← All requirements](../requirements.md#must-have)
