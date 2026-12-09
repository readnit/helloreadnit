# 09 · Safe and secure

**The rule:** Clean on Google Safe Browsing and VirusTotal; no malware, hidden downloads or redirects; your data locked down.

**How we check it:** We run your link through Google Safe Browsing and VirusTotal, and look at what the page loads.

**In the starter:** No third-party scripts; all files served from your own site.

## Why it matters

Readnit puts your app on people's home screens. If it isn't safe, we can't list it, and one unsafe app hurts trust in every app here.

## How to do it

1. Check your link on https://transparencyreport.google.com/safe-browsing/search and https://www.virustotal.com.
2. Only load scripts you trust, from places you control or well-known providers.
3. Never put passwords, API secrets or admin keys in your front-end code (anyone can read it).
4. Lock down your database and storage: for example Firestore security rules that only let people read and write their own data.
5. Escape anything people type before showing it (`textContent`, not `innerHTML`), so nobody can inject code.
6. Add security headers if your host allows: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`.

## Common mistakes

- Firestore or a storage bucket left open to everyone.
- An API key with full admin rights in `app.js`.
- A hacked ad script redirecting people elsewhere.

## Test it yourself

- Both scanners say clean.
- Log out and try to read another person's data from the browser console: you can't.

---

[← All requirements](../requirements.md#must-have) · [Next: 10 · Allowed content only →](10-content.md)
