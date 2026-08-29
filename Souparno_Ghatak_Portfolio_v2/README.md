# Souparno Ghatak — Portfolio (v2)

A professional, animated, responsive developer portfolio built with plain
HTML, CSS, and JavaScript. No build step, no framework, no dependencies
beyond Google Fonts.

## What changed from the previous version

- **Fixed the photo distortion.** The profile photo is now cropped to the
  exact 4:5 ratio the frame displays it at, so nothing gets stretched or
  elongated — just a clean crop.
- **Accurate content.** All projects, skills, experience dates, and contact
  details now match your actual résumé (the earlier draft had placeholder
  text, an unfilled email, and a couple of projects that didn't match your
  final résumé).
- **Added your real certificate link, phone, email, and LinkedIn.**
- **Added a working résumé download** in the nav bar and the contact section.
- **Flagship project gets a matching visual**: the GAN-diffusion project's
  card shows a small canvas animation of noise resolving into your "SG"
  monogram — a nod to the actual denoising process from that project.
- **Robustness fixes**: content no longer depends entirely on JavaScript to
  become visible (a safety timer reveals everything even if something fails),
  and the cursor-glow effect is disabled on touch devices where it doesn't apply.

## Run locally

Just double-click `index.html` — no server, upload, or install needed.
Or, if you prefer a local server:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Publish on GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio`).
2. Upload all files, keeping the folder structure:
   ```
   index.html
   css/style.css
   js/script.js
   assets/profile.jpg
   assets/Souparno_Ghatak_Resume.pdf
   ```
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then **Save**.
6. GitHub will give you a live URL, usually
   `https://<your-username>.github.io/<repo-name>/`.

## Before publishing

- **Project repo links**: search for `class="repo-link"` in `index.html`
  and replace each `href="#"` with the real GitHub URL once those projects
  are pushed publicly.
- **Résumé/photo**: swap `assets/Souparno_Ghatak_Resume.pdf` or
  `assets/profile.jpg` any time — keep the same filenames, or update the
  paths in `index.html` if you rename them.
