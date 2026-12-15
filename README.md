# Shaina Shingari – Portfolio

Live site: https://shainashingari.github.io/

Visual communication designer portfolio, built as a desktop-style interactive page. Static files only: no build step, no server code.

## What's in this repository

| File | What it does |
|---|---|
| `index.html` | The page: title, description, social preview tags, structured data (JSON-LD) and a text version of the content for search engines and screen readers |
| `assets/` | Images (WebP), the Instrument Serif font and the JavaScript. Every path is relative, so it works on GitHub Pages as-is |
| `og-image.png` | Preview picture shown when the link is shared |
| `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` | Browser tab and home-screen icons |
| `robots.txt` | Allows all search engines and points to the sitemap |
| `sitemap.xml` | Lists the page for Google |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are (no Jekyll processing) |

## Publish on GitHub Pages

1. Sign in to GitHub with the account **shainashingari**. The account name must match the URL.
2. Create a new **public** repository named exactly **`shainashingari.github.io`**.
3. Upload everything in this folder to the root of the repository:
   - Use **Add file → Upload files** and drag all the files and the `assets` folder in, then click **Commit changes**.
   - `.nojekyll` is a hidden file. On a Mac, press **Cmd + Shift + .** in Finder to see it before dragging.
4. Go to **Settings → Pages**. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
5. After 1–2 minutes the site is live at https://shainashingari.github.io/.
   - The **Actions** tab shows the deployment.
   - **Settings → Pages → Enforce HTTPS** should be ticked (it is on by default for github.io).

## Pages

| URL | Targets searches like |
|---|---|
| `/` (the desktop) | Shaina Shingari, graphic designer Mumbai, Mumbai graphic design portfolio |
| `/work/` | graphic design portfolio Mumbai, visual communication design projects |
| `/work/nagaland-tourism-branding/` | tourism branding, destination branding, Nagaland brand identity, brand manual |
| `/work/motion-graphics-explainer-videos/` | motion graphics, 2D explainer video, RFID explainer animation, mental health stigma animation |
| `/work/mukha-dakshin-interactive-website/` | interactive website design, South Indian masks, Kathakali, Yakshagana |
| `/mukha-dakshin/` | the Mukha Dakshin website itself |

The project pages are plain HTML files. If you change a project's text, update it in three places so they match:
- `assets/js/app.js` (the desktop windows)
- `<main id="content">` in `index.html` (text version of the desktop)
- the project's page under `work/`

Still missing: `const RESUME_URL = '';` in `assets/js/app.js`. Add your resume PDF to the repo and put its file name there.

## Google Search Console

1. The property `https://shainashingari.github.io/` is verified with the file `googleaea2ddbc86852876.html`. Keep that file in the repo, or Search Console loses verification.
2. If you ever need to verify again, use **URL prefix** and the **HTML file** method.
3. Open **Sitemaps** and submit `sitemap.xml`. It lists all six pages, the project images and the three videos.
4. Paste each page URL into **URL Inspection** at the top, then click **Request indexing**. Start with `/`, then the three `/work/…` pages.
5. Check your work:
   - **Rich Results Test** (search.google.com/test/rich-results): no structured-data errors.
   - **PageSpeed Insights** (pagespeed.web.dev): speed, accessibility and mobile checks.
6. Indexing usually takes a few days to a few weeks. Search `site:shainashingari.github.io` to see whether the page is in.

## Ranking on your name

- Put `https://shainashingari.github.io/` in your Instagram bio, LinkedIn, Behance and email signature. Links from your own profiles are the strongest signal that the site is you.
- Use the same name, **Shaina Shingari**, everywhere.
- To link those profiles in the structured data too, add `"sameAs": ["https://…", "https://…"]` to the Person block.

## Privacy note

The phone number and email shown on the contact card are public: they are in the page, the text version and the structured data, so anyone (and Google) can read them. Remove the phone from all three places if you'd rather not publish it.
