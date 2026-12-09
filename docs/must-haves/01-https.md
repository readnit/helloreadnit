# 01 · A secure link (HTTPS)

**The rule:** Opens over `https://` with a valid certificate, on your own domain or a known host.

**How we check it:** We open the link on a phone. `http://`, certificate warnings and "Not secure" pages are rejected.

**In the starter:** Any HTTPS host (Firebase Hosting, Netlify, Cloudflare Pages, GitHub Pages).

## Why it matters

Phones only install web apps, run service workers and allow the camera, location or sign-in on secure pages. HTTPS also stops anyone on the same Wi-Fi from reading or changing what people see.

## How to do it

1. Host on a service that gives free HTTPS (all the hosts above do, automatically).
2. If you use your own domain, connect it in your host and wait for the certificate to be issued.
3. Load **everything** over HTTPS: images, scripts, fonts, APIs. One `http://` file ("mixed content") breaks the padlock.
4. Redirect `http://` to `https://`, and pick one address (with or without `www`) and redirect the other to it.

## Common mistakes

- Submitting a preview or staging link that expires.
- An image or script still loaded over `http://`.
- A certificate for `example.com` but not `www.example.com`.

## Test it yourself

- Open your link on a phone: there's a padlock and no warning.
- Browser DevTools → Console: no "Mixed Content" errors.
- https://www.ssllabs.com/ssltest/ gives A or better.

---

[← All requirements](../requirements.md#must-have) · [Next: 02 · Built for phones →](02-phone.md)
