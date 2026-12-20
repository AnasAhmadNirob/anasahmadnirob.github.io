# Security Policy

Thank you for helping keep **Md. Anas Ahmad Nirob's Portfolio** (`anasahmadnirob.github.io`) safe and reliable for visitors.

---

## Scope & Architecture

This project is a **static client-side website** hosted on GitHub Pages, built with plain HTML5, CSS3, and vanilla JavaScript. It has:

- **No backend server, database, or user authentication**
- **No cookies or analytics/tracking scripts**
- **No server-side storage of visitor submissions**

The only browser storage and external endpoints used are:

| Component | Details |
| --- | --- |
| `localStorage` | Stores a single UI preference key (`anas-portfolio-theme`: `"dark"` or `"light"`). No personal data is stored. |
| Google Fonts | Loads `Space Grotesk`, `Instrument Serif`, and `JetBrains Mono` stylesheets over HTTPS. |
| FormSubmit | Receives contact form submissions (`https://formsubmit.co/ajax/anasahmadnirob21@gmail.com` / `POST` fallback) over HTTPS to forward them to email, with a hidden `_honey` spam honeypot. |

---

## Supported Versions

Only the latest commit on the default branch (deployed to [https://anasahmadnirob.github.io](https://anasahmadnirob.github.io)) is actively maintained.

| Version | Supported |
| --- | --- |
| Latest (`main` / live site) | Yes |
| Older commits / forks | No |

---

## Reporting a Vulnerability

If you discover a security or privacy issue in this repository or on the live site (for example: XSS, broken external link hijacking, clickjacking/UI redressing, exposed secrets, or contact form abuse), **please report it privately instead of opening a public GitHub Issue**.

### How to Report
Send an email to **[anasahmadnirob21@gmail.com](mailto:anasahmadnirob21@gmail.com)** with the subject line:

```text
[SECURITY] anasahmadnirob.github.io — <short summary>
```

Please include:
1. A clear description of the issue and its potential impact.
2. The affected file(s), URL, or section (e.g., `index.html`, `script.js`, `workbench.html`).
3. Step-by-step instructions or a minimal proof of concept to reproduce the issue.
4. Any suggested fix or mitigation (optional).

> You may also use **GitHub Private Vulnerability Reporting** if enabled in the repository's **Security** tab.

### What to Expect
- This is a personal student portfolio maintained on a best-effort basis; I will aim to acknowledge valid reports promptly and review fixes as soon as possible.
- If a fix is needed, I will apply it in the repository and update the live site before any public disclosure.

---

## Security Practices & Known Considerations

- **No Secrets in Client Code:** Never commit API keys, private tokens, credentials, or sensitive personal records into HTML, CSS, or JavaScript files—everything in this repository is publicly readable.
- **Safe DOM Updates for Form Feedback:** Contact form status messages and fallback `mailto:` links are built using `textContent` and `document.createElement("a")` rather than unsanitized `innerHTML` with user input.
- **External Links:** Social and external links configured via `PROFILE_CONFIG.social` in `script.js` are opened with `rel="noopener noreferrer"` when set to a target URL.
- **Spam Protection:** The contact form includes a hidden `_honey` honeypot field and client-side validation. Because the form uses FormSubmit, additional rate limiting and spam filtering are governed by [FormSubmit's](https://formsubmit.co/) service policies.
- **Static Hosting Caveat:** Since GitHub Pages serves static files, HTTP security headers (such as `Content-Security-Policy`, `X-Content-Type-Options`, and `Referrer-Policy`) cannot be customized directly in repository config files unless placed behind a reverse proxy or alternative host.
- **Please Do Not Submit Sensitive Data:** Do not send passwords, private keys, or confidential documents through the public contact form.

---

## Responsible Disclosure

Please act in good faith when testing:
- Do not attempt denial-of-service (DoS), automated spam flooding of the contact form, or attacks against third-party services (`formsubmit.co`, `fonts.googleapis.com`, or GitHub Pages infrastructure).
- Do not access, modify, or disrupt any data that does not belong to you.

Thank you for practicing responsible disclosure.
