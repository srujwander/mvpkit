# MVPKit website (GitHub Pages)

A static version of the MVPKit Framer component. No build step is needed to host it:
`index.html` + `app.js` + `assets/` are everything GitHub Pages serves.

## Put it online

1. Create a new repository on GitHub (e.g. `mvpkit-site`).
2. Upload **everything in this folder** to the repository root
   (on github.com: **Add file → Upload files**, drag the files and folders in, **Commit**).
   `node_modules/` is not included and isn't needed.
3. In the repository, go to **Settings → Pages**.
   Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

Custom domain (e.g. mvpkit.org): in **Settings → Pages → Custom domain**, enter the domain, then
point your DNS at GitHub Pages as GitHub describes on that page.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `app.js` | The built site (React + the MVPKit component) |
| `assets/logo.svg` | Logo (from the Framer site) |
| `assets/rocket.svg` | Rocket icon that flies down the page (from the Framer site) |
| `assets/person-1/2/3.webp` | The three people in the hero scene |
| `assets/fonts/` | Geist fonts, self-hosted |
| `assets/vendor/three.module.js` | three.js for the 3D hero phone, self-hosted |
| `src/` | Source code, for editing |

## Changing things

**Swap an image:** replace the file in `assets/` with one of the same name. No rebuild needed.

**Change settings or text** (email, links, show/hide calculator or FAQ, copy):
settings are in `src/main.jsx`, all page content is in `src/MVPKitLight.jsx`. Then rebuild:

```bash
npm install
npm run build      # writes a new app.js
```

Commit the new `app.js`. To preview locally while editing: `npm run dev`, then open http://localhost:8000.

## Contact form

The form sends to the email in `src/main.jsx` (`info@mvpkit.org`) through FormSubmit.
After the site is live, send one test message and click **Activate form** in the email FormSubmit sends you.
To use another service (e.g. Formspree), put its URL in `formEndpoint`.
