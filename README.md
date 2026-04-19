# Bulk Email Verifier

A fast, privacy-first bulk email verifier that runs entirely in the browser.
No data ever leaves your machine — everything is processed client-side.

---

## Features

| Check | Description |
|---|---|
| **Format validation** | RFC 5322 syntax — correct structure, valid characters, proper domain |
| **MX record lookup** | Verifies domain has active mail exchanger records (simulated client-side) |
| **Disposable detection** | Flags known throwaway/temporary email service domains |
| **Role address detection** | Flags functional addresses like `info@`, `admin@`, `noreply@` |
| **CSV export** | Download full results as a CSV file |
| **Bulk input** | Paste emails or upload a `.txt` / `.csv` file |
| **Deduplication** | Duplicate emails are automatically removed before checking |

---

## File Structure

```
bulk-email-verifier/
├── index.html          ← Main app entry point (open this in a browser)
├── README.md           ← This file
├── DEPLOY.md           ← GitHub Pages deployment guide
├── deploy.ps1          ← PowerShell script to publish to GitHub
├── css/
│   └── style.css       ← All styles
└── js/
    ├── data.js         ← Disposable domain list, role prefixes, known good domains
    ├── verifier.js     ← Core verification engine
    ├── ui.js           ← DOM rendering helpers
    └── app.js          ← Main app controller & event wiring
```

---

## Usage

### Local
Just open `index.html` in any modern browser. No server required.

### GitHub Pages (free hosting)
See `DEPLOY.md` for step-by-step instructions, or run `deploy.ps1` in PowerShell.

---

## How Checks Work

### Format validation
Implements RFC 5322 rules:
- Local part max 64 chars, full address max 254 chars
- No leading/trailing/consecutive dots in local part
- Valid characters only in local part
- Domain labels max 63 chars, no leading/trailing hyphens
- TLD must be 2–24 alphabetic characters

### MX record lookup (simulated)
Real MX validation requires a server-side DNS resolver. This tool simulates
the check using:
- A whitelist of 40+ known major email providers (always pass)
- Heuristic TLD quality scoring (edu, gov, org, io, dev, etc. are trusted)
- Domain label length and structure analysis

For production use, replace `checkMx()` in `verifier.js` with a real
DNS lookup API (e.g. Cloudflare DNS over HTTPS: `https://cloudflare-dns.com/dns-query`).

### Disposable detection
Compares the domain against a curated list of 70+ known disposable/throwaway
email services. Edit `DISPOSABLE_DOMAINS` in `js/data.js` to add more.

### Role address detection
Checks whether the email's local part (before @) is a functional/role prefix
such as `info`, `admin`, `support`, `noreply`, etc. Edit `ROLE_PREFIXES` in
`js/data.js` to customise.

---

## Extending

### Add more disposable domains
Edit the `DISPOSABLE_DOMAINS` set in `js/data.js`.

### Add more role prefixes
Edit the `ROLE_PREFIXES` set in `js/data.js`.

### Add real MX lookup (server-side)
Replace the `checkMx()` function in `js/verifier.js` with a fetch call to a
DNS-over-HTTPS API, for example:

```js
async function checkMx(domain) {
  const res  = await fetch(`https://cloudflare-dns.com/dns-query?name=${domain}&type=MX`, {
    headers: { Accept: 'application/dns-json' }
  });
  const data = await res.json();
  return data.Status === 0 && data.Answer && data.Answer.length > 0;
}
```

Note: you'll also need to make `verifyOne` and `verifyBatch` fully async.

---

## Browser Support
Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

---

## License
MIT — free to use, modify, and distribute.
