# Tickit Public Website (`samchan88/tickit-site`)

Static GitHub Pages website for **Tickit** (`com.samchan88.tickit`), providing the publicly accessible URLs required for Google Play Store submission:

- **Landing Page:** `https://samchan88.github.io/tickit-site/`
- **Privacy Policy (Play Console App Content):** `https://samchan88.github.io/tickit-site/privacy.html`
- **Terms & Wellness Notice:** `https://samchan88.github.io/tickit-site/terms.html`
- **Support & Closed Tester Guide:** `https://samchan88.github.io/tickit-site/support.html`

## Quick 3-Step Publish Guide

1. **Update `config.js`**:
   Open `config.js` and replace:
   - `supportEmail` with your new dedicated public Gmail
   - `googleGroupUrl` with your Google Group URL (e.g., `https://groups.google.com/g/tickit-testers`)
   - `feedbackFormUrl` with your Google Form URL (or keep GitHub Issues)

2. **Create & Push the Public Repo on GitHub**:
   Create a new **Public** repository named `tickit-site` under `samchan88`, then run inside this `tickit-site/` folder:
   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "Initial Tickit public site & Privacy Policy"
   git remote add origin https://github.com/samchan88/tickit-site.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   In GitHub, open **`samchan88/tickit-site` → Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save** — your live site will be online in ~60 seconds at `https://samchan88.github.io/tickit-site/`.
