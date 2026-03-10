# Dappled Studios website

Static site for [dappledstudios.com](https://www.dappledstudios.com). Built for GitHub Pages.

## Setup

### 1. Contact form (Formspree)

1. Sign up at [formspree.io](https://formspree.io) and create a new form.
2. Copy your form endpoint (e.g. `https://formspree.io/f/xxxxxxxx`).
3. In `index.html`, replace `YOUR_FORM_ID` in the form `action` with your Formspree form ID:
   - Find: `action="https://formspree.io/f/YOUR_FORM_ID"`
   - Use the ID from the URL (e.g. if your endpoint is `https://formspree.io/f/abc123xy`, the ID is `abc123xy`).
4. In Formspree, set the notification email to `bartek@dappledstudios.com` (or your preferred address).

### 2. GitHub Pages

1. Create a new repository (e.g. `dappledstudios` or `dappled-website`).
2. Push this folder’s contents to the default branch (e.g. `main`).
3. In the repo: **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` (or your default) → root → Save.
4. The site will be available at `https://<username>.github.io/<repo>/` (or your custom domain once DNS is set).

### 3. Custom domain (when leaving Wix)

1. This repo includes a `CNAME` file with `www.dappledstudios.com`.
2. In your DNS provider (where you manage dappledstudios.com), add:
   - **CNAME** record: `www` → `<\username>.github.io` (use your GitHub username).
   - For apex `dappledstudios.com`, follow [GitHub’s custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) (e.g. A records or CNAME flattening).
3. In the repo: **Settings → Pages** → Custom domain: `www.dappledstudios.com` → Save.
4. After DNS propagates, HTTPS will be enabled automatically.

## Local preview

Open `index.html` in a browser, or use a simple static server:

```bash
npx serve .
```

Then visit the URL shown (e.g. http://localhost:3000).
