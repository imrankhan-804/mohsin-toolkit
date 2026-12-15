# Mohsin Toolkit v2.0.0

A modern, responsive personal hub for useful apps, AI services, web utilities, gaming destinations and project downloads.

## Highlights

- Modern responsive dashboard for desktop and mobile
- Live search across tool names, descriptions and categories
- Category filters and grid/list layouts
- Favorites saved locally in the browser
- Dark/light theme preference
- Built-in text case converter and word/character counter
- JSON formatter and minifier with validation
- Length unit converter
- Local password generator using the browser Crypto API
- Installable Progressive Web App (PWA)
- Service worker app-shell caching for offline access to the interface
- No framework, build step, backend, API key or external JavaScript dependency

## Run locally

You can open `index.html` directly for most features. PWA installation and service-worker caching require HTTPS or localhost.

### Python local server

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Deploy

This is a static website. You can deploy the repository root using GitHub Pages, Cloudflare Pages, Netlify or Vercel.

For GitHub Pages:
1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch** and choose `main` / root.
4. Save and wait for the published URL.

The project uses relative asset paths, so it also works when hosted from a GitHub Pages project subpath.

## Customize

Edit the `tools` array near the top of `app.js` to add, remove or update external links. Each item uses:

```js
{
  name: "Tool name",
  category: "apps",
  icon: "✦",
  desc: "Short description",
  url: "https://example.com/",
  tag: "CATEGORY"
}
```

Supported categories: `apps`, `ai`, `web`, `gaming`, `downloads`, `links`.

Replace the generic GitHub link in the footer and the **Latest Release** item in `app.js` with this project's actual repository/release URL after the repository is confirmed.

## Project structure

```text
mohsin-toolkit/
├── assets/
│   └── icon.svg
├── app.js
├── index.html
├── manifest.json
├── styles.css
├── sw.js
└── README.md
```

## Privacy and security notes

- Favorites and theme preference are stored in local browser storage.
- Text and JSON utilities run locally in the browser.
- Passwords are generated locally with `crypto.getRandomValues()` and are not sent to a server.
- External resources open on their own websites; review their privacy policies and terms.
- The toolkit does not collect analytics or send user content to a backend.

## Credits

**Developer:** Mohsin Khan
**Project:** Mohsin Toolkit
**Version:** 2.0.0

## License

No license has been specified in the supplied project. Add a license file only after choosing the license you want to publish under.
